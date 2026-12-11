const app = Vue.createApp({
  data() {
    return {
      siteTitle: 'My Little Pony: Mane Six Guide',
      logoImage: 'images/LogoMLP.jpg',
      groupMembers: 'Romain, Ethan, Eliz & Florian',
      currentYear: 2026,
      hoveredIndex: null,
      showExtraTraits: true,
      ponies: [
        {
          id: 'twilight',
          name: 'Twilight Sparkle',
          element: 'Element of Magic',
          species: 'Alicorn',
          symbol: '✦',
          image: 'images/Sparkle.jpg',
          cardBg: '#f3e8ff',
          accentColor: '#7e22ce',
          ribbonBg: '#faf7fd',
          hometown: 'Canterlot / Ponyville',
          pet: 'Owlowiscious (Owl)',
          description:
            'A thoughtful and organized scholar who became the Princess of Friendship. She loves books, magic theory, and careful planning.',
          traits: ['Studious Leader', 'Alicorn Magic', 'Detail-Oriented']
        },
        {
          id: 'rainbow',
          name: 'Rainbow Dash',
          element: 'Element of Loyalty',
          species: 'Pegasus',
          symbol: '⚡',
          image: 'images/Rainbow_Dash.jpg',
          cardBg: '#e0f2fe',
          accentColor: '#0369a1',
          ribbonBg: '#f4f9fd',
          hometown: 'Cloudsdale / Ponyville',
          pet: 'Tank (Tortoise)',
          description:
            'The fastest flier in Equestria and a member of the Wonderbolts. Confident, athletic, and fiercely loyal to her friends.',
          traits: ['Sonic Rainboom', 'Sky Athlete', 'Fiercely Loyal']
        },
        {
          id: 'pinkie',
          name: 'Pinkie Pie',
          element: 'Element of Laughter',
          species: 'Earth Pony',
          symbol: '🎈',
          image: 'images/Pinkie_Pie.jpg',
          cardBg: '#fce7f3',
          accentColor: '#be185d',
          ribbonBg: '#fdf6fa',
          hometown: 'Rock Farm / Sugarcube Corner',
          pet: 'Gummy (Alligator)',
          description:
            'An energetic baker and party planner who brings joy everywhere she goes with upbeat songs, treats, and boundless enthusiasm.',
          traits: ['Party Planner', 'Master Baker', 'Boundless Joy']
        },
        {
          id: 'rarity',
          name: 'Rarity',
          element: 'Element of Generosity',
          species: 'Unicorn',
          symbol: '💎',
          image: 'images/Rarity.jpg',
          cardBg: '#faf5ff',
          accentColor: '#6b21a8',
          ribbonBg: '#f9f7fc',
          hometown: 'Ponyville (Carousel Boutique)',
          pet: 'Opalescence (Cat)',
          description:
            'A glamorous fashion designer with high standards and a generous heart. She crafts outfits for every occasion and helps friends in need.',
          traits: ['Fashion Designer', 'Gem Sense', 'Generous Spirit']
        },
        {
          id: 'applejack',
          name: 'Applejack',
          element: 'Element of Honesty',
          species: 'Earth Pony',
          symbol: '🍎',
          image: 'images/Applejack.jpg',
          cardBg: '#ffedd5',
          accentColor: '#b45309',
          ribbonBg: '#fdf8f3',
          hometown: 'Sweet Apple Acres',
          pet: 'Winona (Dog)',
          description:
            'A hardworking orchard farmer known for her reliability, strength, and straightforward honesty. Family and duty come first.',
          traits: ['Orchard Farmer', 'Strong & Reliable', 'Plainspoken Honesty']
        },
        {
          id: 'fluttershy',
          name: 'Fluttershy',
          element: 'Element of Kindness',
          species: 'Pegasus',
          symbol: '🦋',
          image: 'images/Fluttershy.jpg',
          cardBg: '#fefce8',
          accentColor: '#a16207',
          ribbonBg: '#fcfbf4',
          hometown: 'Cottage near Everfree Forest',
          pet: 'Angel (Bunny)',
          description:
            'Gentle, soft-spoken, and deeply caring toward woodland creatures. Quiet by nature, yet courageous when protecting others.',
          traits: ['Animal Caretaker', 'Gentle & Empathetic', 'Quiet Courage']
        }
      ]
    };
  },
  computed: {
    totalPonies() {
      return this.ponies.length;
    }
  },
  methods: {
    setHovered(index) {
      this.hoveredIndex = index;
    },
    clearHovered() {
      this.hoveredIndex = null;
    },
    toggleDetails() {
      this.showExtraTraits = !this.showExtraTraits;
      this.$nextTick(renderBackgroundStickers);
    }
  }
});

app.component('pony-ribbon', {
  props: {
    pony: {
      type: Object,
      required: true
    },
    showExtra: {
      type: Boolean,
      required: true
    }
  },
  computed: {
    ribbonStyle() {
      return {
        backgroundColor: this.pony.ribbonBg,
        borderTop: '1px solid #e2dce8',
        borderBottom: '1px solid #e2dce8',
        borderLeft: `10px solid ${this.pony.accentColor}`,
        borderRight: `10px solid ${this.pony.accentColor}`
      };
    }
  },
  template: /* html */ `
    <article :id="pony.id" class="pony-ribbon" :style="ribbonStyle">
      <div class="ribbon-portrait-box" :style="{ borderColor: pony.accentColor }">
        <img :src="pony.image" :alt="pony.name" class="ribbon-photo" />
      </div>

      <div class="ribbon-content">
        <div class="ribbon-header">
          <h2 :style="{ color: pony.accentColor }">{{ pony.name }}</h2>
          <span class="element-badge" :style="{ backgroundColor: pony.accentColor }">
            {{ pony.symbol }} {{ pony.element }}
          </span>
        </div>

        <p class="ribbon-description">{{ pony.description }}</p>

        <ul class="traits-list">
          <li v-for="trait in pony.traits" :key="trait" :style="{ borderColor: pony.accentColor }">
            {{ trait }}
          </li>
        </ul>

        <div v-if="showExtra" class="extra-meta">
          <span><strong>Hometown:</strong> {{ pony.hometown }}</span>
          <span><strong>Pet:</strong> {{ pony.pet }}</span>
        </div>
        <p v-else class="hidden-note">Extra trivia hidden.</p>
      </div>
    </article>
  `
});

app.mount('#app');

function renderBackgroundStickers() {
  const layer = document.querySelector('.stickers-layer');
  const content = document.querySelector('.container, .ribbons-wrapper');
  if (!layer || !content) {
    return;
  }

  layer.replaceChildren();

  const appBounds = document.querySelector('#app').getBoundingClientRect();
  const contentBounds = content.getBoundingClientRect();
  const width = layer.clientWidth;
  const clearanceX = document.documentElement.clientWidth * 0.01;
  const clearanceY = document.documentElement.clientHeight * 0.01;
  const desiredStickersPerSide = content.classList.contains('container') ? 18 : 36;
  const stickerImages = [
    'images/StickersCoeur.png',
    'images/StickersArcenciel.png',
    'images/StickersCupcake.png',
    'images/StickersEclair.png',
    'images/StickersSpike.png'
  ];
  const padding = 8;
  const topBoundary = document.querySelector('.navbar').getBoundingClientRect().bottom -
    appBounds.top + padding;
  const bottomBoundary = document.querySelector('.site-footer').getBoundingClientRect().top -
    appBounds.top - padding;
  const availableHeight = bottomBoundary - topBoundary;
  const spacing = 18;
  const sides = [
    { left: 0, right: contentBounds.left - appBounds.left },
    { left: contentBounds.right - appBounds.left, right: width }
  ];
  const narrowestSide = Math.min(
    sides[0].right - sides[0].left,
    sides[1].right - sides[1].left
  );
  const maxStickerSize = Math.min(68, narrowestSide - 2 * padding);
  const maxRows = Math.floor((availableHeight + spacing) / (40 + spacing));
  const columns = Math.max(
    1,
    Math.floor((narrowestSide - 2 * padding + spacing) / (maxStickerSize + spacing))
  );
  const stickersPerSide = Math.min(desiredStickersPerSide, columns * maxRows);
  if (stickersPerSide < 1) {
    return;
  }
  const rows = Math.ceil(stickersPerSide / columns);
  const stickerSize = Math.min(
    maxStickerSize,
    (availableHeight - spacing * (rows - 1)) / rows
  );
  if (stickerSize < 24) {
    return;
  }
  const rowHeight = availableHeight / rows;

  const forbiddenAreas = Array.from(document.querySelectorAll(
    '.navbar, .controls-bar, .subtitle, .pony-ribbon, .pony-square, .back-wrapper, .site-footer'
  )).map((element) => {
    const bounds = element.getBoundingClientRect();
    const isCard = element.classList.contains('pony-ribbon') ||
      element.classList.contains('pony-square');
    const extraX = padding + (isCard ? clearanceX : 0);
    const extraY = padding + (isCard ? clearanceY : 0);

    return {
      left: bounds.left - appBounds.left - extraX,
      top: bounds.top - appBounds.top - extraY,
      right: bounds.right - appBounds.left + extraX,
      bottom: bounds.bottom - appBounds.top + extraY
    };
  });

  sides.forEach((side) => {
    const sideWidth = side.right - side.left;
    const columnWidth = sideWidth / columns;
    const horizontalJitter = Math.max(0, columnWidth - stickerSize - 2 * padding);
    const verticalJitter = Math.max(0, rowHeight - stickerSize - 2 * padding);
    const overlaps = (left, top, area) =>
      left < area.right &&
      left + stickerSize > area.left &&
      top < area.bottom &&
      top + stickerSize > area.top;

    const sideAreas = forbiddenAreas.slice();
    const stickerSequence = Array.from(
      { length: stickersPerSide },
      (_, index) => stickerImages[index % stickerImages.length]
    );
    for (let index = stickerSequence.length - 1; index > 0; index -= 1) {
      const randomIndex = Math.floor(Math.random() * (index + 1));
      [stickerSequence[index], stickerSequence[randomIndex]] =
        [stickerSequence[randomIndex], stickerSequence[index]];
    }

    const slots = [];
    for (let row = 0; row < rows; row += 1) {
      for (let column = 0; column < columns; column += 1) {
        slots.push({ row, column });
      }
    }
    for (let index = slots.length - 1; index > 0; index -= 1) {
      const randomIndex = Math.floor(Math.random() * (index + 1));
      [slots[index], slots[randomIndex]] = [slots[randomIndex], slots[index]];
    }

    let placedCount = 0;
    for (const slot of slots) {
      if (placedCount === stickersPerSide) {
        break;
      }

      const cellLeft = side.left + slot.column * columnWidth;
      const cellTop = topBoundary + slot.row * rowHeight;
      let position = null;

      for (let attempt = 0; attempt < 80; attempt += 1) {
        const left = cellLeft + padding + Math.random() * horizontalJitter;
        const top = cellTop + padding + Math.random() * verticalJitter;
        if (!sideAreas.some((area) => overlaps(left, top, area))) {
          position = { left, top };
          sideAreas.push({
            left: left - padding,
            top: top - padding,
            right: left + stickerSize + padding,
            bottom: top + stickerSize + padding
          });
          break;
        }
      }

      if (!position) {
        continue;
      }

      const sticker = document.createElement('img');
      sticker.className = 'background-sticker';
      sticker.src = stickerSequence[placedCount];
      sticker.alt = '';
      sticker.style.left = `${position.left}px`;
      sticker.style.top = `${position.top}px`;
      sticker.style.width = `${stickerSize}px`;
      sticker.style.height = `${stickerSize}px`;
      layer.append(sticker);
      placedCount += 1;
    }
  });
}

renderBackgroundStickers();
window.addEventListener('resize', renderBackgroundStickers);