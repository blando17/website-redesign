/* ==========================================================================
   AUDIT ONE PAGE
   Counts the things that make a page look generic or hard to use.

   HOW TO USE
   Open the page, paste this whole file into the browser console, and press Enter.
   Or run it with a browser tool: its last value is the result.
   It only reads the page. It changes nothing and sends nothing.

   The "look" list says where to look. A number is a hint, not a verdict: a drawing
   tool needs many icons, and a landing page has few text sizes.
   ========================================================================== */
(() => {
  const FIRST_SCREEN = innerHeight;
  const all = [...document.body.querySelectorAll('*')];

  /* ---- Helpers ---- */
  const isVisible = (element) => {
    const box = element.getBoundingClientRect();
    return (
      box.width > 0 &&
      box.height > 0 &&
      element.checkVisibility?.({ opacityProperty: true, visibilityProperty: true }) !== false
    );
  };
  const onFirstScreen = (element) => {
    const box = element.getBoundingClientRect();
    return box.top < FIRST_SCREEN && box.bottom > 0 && box.left < innerWidth && box.right > 0;
  };
  // The menu and top bar are the same on every page, so they are counted apart.
  const main = document.querySelector('main, [role=main]');
  const inFrame = (element) =>
    main
      ? !main.contains(element)
      : Boolean(element.closest('nav, [role=navigation], body > header'));
  const describe = (element) => {
    const name = (element.getAttribute('aria-label') || element.textContent || '')
      .trim()
      .replace(/\s+/g, ' ')
      .slice(0, 40);
    const className =
      typeof element.className === 'string' ? element.className.trim().split(/\s+/)[0] : '';
    return (
      element.tagName.toLowerCase() +
      (className ? '.' + className : '') +
      (name ? ` "${name}"` : '')
    );
  };
  const countBy = (list) => {
    const counts = {};
    for (const item of list) counts[item] = (counts[item] || 0) + 1;
    return Object.fromEntries(Object.entries(counts).sort((a, b) => b[1] - a[1]));
  };

  // A canvas turns any CSS colour (rgb, oklch, color-mix) into plain numbers.
  const context = Object.assign(document.createElement('canvas'), {
    width: 1,
    height: 1,
  }).getContext('2d', { willReadFrequently: true });
  const known = new Map();
  const toNumbers = (colour) => {
    if (!known.has(colour)) {
      context.clearRect(0, 0, 1, 1);
      context.fillStyle = colour;
      context.fillRect(0, 0, 1, 1);
      const [red, green, blue, alpha] = context.getImageData(0, 0, 1, 1).data;
      known.set(colour, [red, green, blue, alpha / 255]);
    }
    return known.get(colour);
  };
  const lightness = ([red, green, blue]) => {
    const [r, g, b] = [red, green, blue].map((value) => {
      const part = value / 255;
      return part <= 0.04045 ? part / 12.92 : ((part + 0.055) / 1.055) ** 2.4;
    });
    return 0.2126 * r + 0.7152 * g + 0.0722 * b;
  };
  const layer = (top, bottom) =>
    [0, 1, 2].map((i) => top[i] * top[3] + bottom[i] * (1 - top[3])).concat(1);

  // The colour behind an element, or null when a picture, gradient or blur makes it unknown.
  const backgroundOf = (element) => {
    const layers = [];
    for (let node = element; node; node = node.parentElement) {
      const style = getComputedStyle(node);
      if (
        style.backgroundImage !== 'none' ||
        (style.backdropFilter && style.backdropFilter !== 'none')
      )
        return null;
      const colour = toNumbers(style.backgroundColor);
      if (colour[3] > 0) layers.push(colour);
      if (colour[3] === 1) break;
    }
    return layers.reverse().reduce((below, colour) => layer(colour, below), [255, 255, 255, 1]);
  };

  /* ---- What is on the page ---- */
  const visible = all.filter(isVisible);
  const withText = visible.filter((element) =>
    [...element.childNodes].some((node) => node.nodeType === 3 && node.textContent.trim())
  );
  const styles = new Map(visible.map((element) => [element, getComputedStyle(element)]));

  /* ---- Icons ---- */
  const isIcon = (element) => {
    const box = element.getBoundingClientRect();
    const small = box.width <= 48 && box.height <= 48 && box.width >= 8;
    return (
      small &&
      (element.tagName.toLowerCase() === 'svg' ||
        (element.tagName === 'I' &&
          !element.textContent.trim() &&
          /icon|fa-|bi-/.test(element.className)))
    );
  };
  const allIcons = visible.filter(isIcon);
  const icons = allIcons.filter((icon) => !inFrame(icon));
  const boxedIcons = icons.filter((icon) => {
    const box = icon.parentElement;
    if (
      !box ||
      box.closest('button, a, [role=button], input, label') === box ||
      box.textContent.trim()
    )
      return false;
    const size = box.getBoundingClientRect();
    const style = getComputedStyle(box);
    const filled =
      toNumbers(style.backgroundColor)[3] > 0.02 ||
      style.backgroundImage !== 'none' ||
      parseFloat(style.borderTopWidth) > 0;
    return (
      filled && size.width <= 72 && size.height <= 72 && Math.abs(size.width - size.height) < 6
    );
  });
  const besideHeadings = icons.filter((icon) => {
    const heading =
      icon.closest('h1, h2, h3, h4') ||
      [icon.nextElementSibling, icon.parentElement?.nextElementSibling].find(
        (next) =>
          next?.matches?.('h1, h2, h3, h4') || next?.firstElementChild?.matches?.('h1, h2, h3, h4')
      );
    return Boolean(heading);
  });
  const emoji = withText.filter((element) =>
    [...element.childNodes].some(
      (node) => node.nodeType === 3 && /\p{Emoji_Presentation}/u.test(node.textContent)
    )
  );

  /* ---- Type, shape and colour ---- */
  const textSizes = countBy(withText.map((element) => styles.get(element).fontSize));
  const fonts = countBy(
    withText.map((element) => styles.get(element).fontFamily.split(',')[0].replace(/["']/g, ''))
  );
  // Circles and pills don't count as a corner size. Shadows are compared by shape, not colour.
  const corners = countBy(
    visible
      .map((element) => styles.get(element).borderTopLeftRadius)
      .filter((value) => value !== '0px' && !value.includes('%') && parseFloat(value) < 100)
  );
  const shadows = countBy(
    visible
      .map((element) => styles.get(element).boxShadow)
      .filter((value) => value !== 'none')
      .map((value) => value.replace(/[a-z]+\([^)]*\) ?/g, ''))
  );
  const often = (counts) => Object.values(counts).filter((count) => count >= 3).length;
  const gradients = visible.filter((element) =>
    styles.get(element).backgroundImage.includes('gradient')
  );
  const purpleGradients = gradients.filter((element) => {
    const colours =
      styles.get(element).backgroundImage.match(/(?:rgba?|oklch|oklab|color|hsla?)\([^()]*\)/g) ||
      [];
    return colours
      .map(toNumbers)
      .some(
        ([red, green, blue, alpha]) =>
          alpha > 0.4 && blue > 150 && red > 70 && red < 200 && green < 130 && blue - green > 60
      );
  });

  const bodySize = parseFloat(Object.keys(textSizes)[0] || '16');
  const headings = visible.filter((element) => element.matches('h1, h2, h3') && !inFrame(element));
  const weakHeadings = headings.filter(
    (element) => parseFloat(styles.get(element).fontSize) < bodySize * 1.15
  );

  /* ---- Reading and pressing ---- */
  let unmeasured = 0;
  const weakContrast = [];
  for (const element of withText) {
    const style = styles.get(element);
    if (element.closest('[disabled], [aria-disabled=true]')) continue;
    const behind = backgroundOf(element);
    if (!behind) {
      unmeasured++;
      continue;
    }
    const [one, two] = [lightness(layer(toNumbers(style.color), behind)), lightness(behind)].sort(
      (a, b) => b - a
    );
    const ratio = (one + 0.05) / (two + 0.05);
    const size = parseFloat(style.fontSize);
    const isLarge = size >= 24 || (size >= 18.66 && Number(style.fontWeight) >= 700);
    if (ratio < (isLarge ? 3 : 4.5))
      weakContrast.push(`${ratio.toFixed(1)}:1 ${describe(element)}`);
  }

  const controls = visible.filter((element) =>
    element.matches('button, a[href], input:not([type=hidden]), select, textarea, [role=button]')
  );
  const isPhone = innerWidth < 768;
  const smallest = isPhone ? 44 : 24;
  const smallTargets = controls.filter((element) => {
    const box = element.getBoundingClientRect();
    const inSentence = element.tagName === 'A' && getComputedStyle(element).display === 'inline';
    const offScreen = box.bottom + scrollY <= 0 || box.right + scrollX <= 0; // such as a "skip to content" link
    return (
      !inSentence &&
      !offScreen &&
      !element.matches('[type=checkbox], [type=radio]') &&
      (box.height < smallest || box.width < smallest)
    );
  });
  const withoutName = controls.filter((element) => {
    if (element.matches('input, select, textarea'))
      return (
        !element.labels?.length &&
        !element.getAttribute('aria-label') &&
        !element.getAttribute('aria-labelledby') &&
        !element.title
      );
    return (
      !element.textContent.trim() &&
      !element.getAttribute('aria-label') &&
      !element.getAttribute('aria-labelledby') &&
      !element.title &&
      !element.querySelector('img[alt]:not([alt=""]), svg title')
    );
  });
  const sideways = Math.max(
    0,
    document.documentElement.scrollWidth - document.documentElement.clientWidth
  );
  const slogans = (
    document.body.innerText.match(
      /\b(unlock|seamless(?:ly)?|supercharge|elevate|effortless(?:ly)?|cutting-edge|game-?chang\w+|revolutioni[sz]e|empower|next-gen(?:eration)?|unleash)\b/gi
    ) || []
  ).map((word) => word.toLowerCase());

  /* ---- Result ---- */
  const firstScreenIcons = icons.filter(onFirstScreen).length;
  const look = [];
  const flag = (when, message) => when && look.push(message);
  flag(sideways > 1, `The page scrolls sideways by ${sideways}px.`);
  flag(weakContrast.length, `${weakContrast.length} texts have weak contrast.`);
  flag(withoutName.length, `${withoutName.length} controls have no name for a screen reader.`);
  flag(smallTargets.length, `${smallTargets.length} controls are smaller than ${smallest}px.`);
  flag(
    firstScreenIcons > 12,
    `${firstScreenIcons} icons on the first screen. Which ones does nobody need?`
  );
  flag(boxedIcons.length > 1, `${boxedIcons.length} icons sit in a small box.`);
  flag(besideHeadings.length > 2, `${besideHeadings.length} headings have an icon beside them.`);
  flag(emoji.length > 2, `${emoji.length} texts use emoji.`);
  flag(
    often(textSizes) > 8,
    `${often(textSizes)} text sizes used three times or more. Aim for five or six.`
  );
  flag(
    often(corners) > 6,
    `${often(corners)} corner sizes used three times or more. Aim for three or four.`
  );
  flag(
    often(shadows) > 6,
    `${often(shadows)} shadows used three times or more. Aim for two or three.`
  );
  flag(Object.keys(fonts).length > 3, `${Object.keys(fonts).length} different fonts.`);
  flag(
    purpleGradients.length,
    `${purpleGradients.length} purple or violet gradients. Do they come from the brand?`
  );
  flag(!document.querySelector('h1'), 'There is no main heading (h1).');
  flag(
    weakHeadings.length,
    `${weakHeadings.length} headings are hardly larger than the body text.`
  );
  flag(slogans.length > 1, `Slogan words: ${[...new Set(slogans)].join(', ')}.`);

  return {
    page: location.pathname + location.hash,
    width: innerWidth,
    look,
    counts: {
      iconsOnFirstScreen: firstScreenIcons,
      iconsOnPage: icons.length,
      iconsInMenuAndTopBar: allIcons.length - icons.length,
      boxedIcons: boxedIcons.length,
      iconsBesideHeadings: besideHeadings.length,
      iconSizes: countBy(
        icons.map((icon) => Math.round(icon.getBoundingClientRect().width) + 'px')
      ),
      textSizes,
      fonts,
      cornerSizes: corners,
      shadows: Object.keys(shadows).length,
      gradients: gradients.length,
      weakContrast: weakContrast.length,
      textsNotMeasured: unmeasured, // over a picture, gradient or glass: check these by eye
      smallTargets: smallTargets.length,
      sidewaysScroll: sideways,
    },
    examples: {
      weakContrast: weakContrast.slice(0, 10),
      smallTargets: smallTargets.slice(0, 8).map(describe),
      withoutName: withoutName.slice(0, 8).map(describe),
      weakHeadings: weakHeadings.slice(0, 8).map(describe),
    },
  };
})();
