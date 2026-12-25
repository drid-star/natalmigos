import {
  allImageModules,
  allTextModules,
  poemTextModules,
} from 'virtual:christmas-content';

export type GiftItemType = 'carta' | 'imagem' | 'link';
export type PackageSize = 'livro' | 'alto' | 'quadrado' | 'envelope' | 'pequeno';

export interface Poem {
  id: string;
  title: string;
  lines: string[];
  styleVariant: 'italic' | 'roman';
}

export interface FloatingPoemLane {
  id: string;
  top: string;
  duration: string;
  delay: string;
  direction: 'left' | 'right';
  baseOpacity: number;
  sizeClass: string;
  poems: Poem[];
}

export interface WrappingPaper {
  id: string;
  name: string;
  image: string;
  ribbon: string;
  ribbonLight: string;
  ribbonDark: string;
  boxInterior: string;
  borderTint: string;
}

export interface GiftItem {
  id: string;
  type: GiftItemType;
  size: PackageSize;
  roman: string;
  title: string;
  salutation?: string;
  paragraphs: string[];
  closing?: string;
  signature?: string;
  image?: string;
  images?: string[];
  imageAlt: string;
  isCutout?: boolean;
  stampImage?: string;
  linkUrl?: string;
  linkLabel?: string;
  wrapping: WrappingPaper;
  stampLabel: string;
}

export interface PersonBundle {
  id: string;
  password: string;
  recipientName: string;
  hint?: string;
  items: GiftItem[];
}

const BASE_URL = import.meta.env.BASE_URL || '/';

function withBase(assetPath: string): string {
  const normalizedBase = BASE_URL.endsWith('/') ? BASE_URL : `${BASE_URL}/`;
  return `${normalizedBase}${assetPath.replace(/^\/+/, '')}`;
}

export const CHRISTMAS_ASSETS = {
  tree: withBase('/assets/aistudio/tree_opt.webp'),
  sealHolder: withBase('/assets/aistudio/seal_opt.webp'),
  paperScan: withBase('/assets/aistudio/paper_grain.webp'),
};

// 5 vintage seal postage stamps attached by the user for the letters
export const LETTER_STAMPS: string[] = [
  withBase('/assets/aistudio/stamp_1_russia.png'),
  withBase('/assets/aistudio/stamp_2_danmark.png'),
  withBase('/assets/aistudio/stamp_3_foroyar.png'),
  withBase('/assets/aistudio/stamp_4_otarie_portrait.png'),
  withBase('/assets/aistudio/stamp_5_otarie_pair.png'),
];

// All 6 wrapping paper images provided by the user
export const WRAPPING_PAPERS: WrappingPaper[] = [
  {
    id: 'wrap-plaid-green-red',
    name: 'Xadrez aquarela verde e vermelho',
    image: withBase('/assets/aistudio/wrap_plaid_green_red.png'),
    ribbon: '#8B232D',
    ribbonLight: '#B64953',
    ribbonDark: '#5E141B',
    boxInterior: '#F4ECDD',
    borderTint: '#596A55',
  },
  {
    id: 'wrap-emerald-stars',
    name: 'Losangos verde-esmeralda e estrelas douradas',
    image: withBase('/assets/aistudio/image_29195803.png'),
    ribbon: '#D9AE5B',
    ribbonLight: '#F3D89A',
    ribbonDark: '#A87F32',
    boxInterior: '#EBF0E6',
    borderTint: '#2E4C37',
  },
  {
    id: 'wrap-harlequin-crimson',
    name: 'Losangos creme e azul com estrelas carmesim',
    image: withBase('/assets/aistudio/image_c7d9cf70.png'),
    ribbon: '#8F1E28',
    ribbonLight: '#C0444F',
    ribbonDark: '#5D1017',
    boxInterior: '#F6F0E4',
    borderTint: '#7A6857',
  },
  {
    id: 'wrap-pine-trellis',
    name: 'Treliça de pinho e laços vermelhos',
    image: withBase('/assets/aistudio/image_cafd7ac0.png'),
    ribbon: '#96222C',
    ribbonLight: '#C44E58',
    ribbonDark: '#64131B',
    boxInterior: '#FBF5E8',
    borderTint: '#6B5C48',
  },
  {
    id: 'wrap-argyle-ornaments',
    name: 'Argyle natalino com enfeites e laços',
    image: withBase('/assets/aistudio/wrap_argyle_ornaments.png'),
    ribbon: '#2E4D36',
    ribbonLight: '#54785E',
    ribbonDark: '#1C3122',
    boxInterior: '#F8F2E6',
    borderTint: '#614F43',
  },
  {
    id: 'wrap-burgundy-gold',
    name: 'Tartan bordô, verde e dourado',
    image: withBase('/assets/aistudio/wrap_hero.webp'),
    ribbon: '#DFB668',
    ribbonLight: '#F6DFA8',
    ribbonDark: '#A98134',
    boxInterior: '#F5ECE0',
    borderTint: '#4B282A',
  },
];

// Package geometry specs for varied sizes (inspired by stacked Christmas parcels)
export const PACKAGE_SIZE_SPECS: Record<
  PackageSize,
  { width: number; height: number; sideDepth: number; label: string; aspectClass: string }
> = {
  livro: { width: 320, height: 112, sideDepth: 22, label: 'Pacote livro', aspectClass: 'aspect-[4/3]' },
  envelope: { width: 292, height: 92, sideDepth: 14, label: 'Envelope', aspectClass: 'aspect-[16/10]' },
  quadrado: { width: 224, height: 128, sideDepth: 26, label: 'Caixa quadrada', aspectClass: 'aspect-square' },
  alto: { width: 196, height: 152, sideDepth: 28, label: 'Caixa alta', aspectClass: 'aspect-[3/4]' },
  pequeno: { width: 176, height: 98, sideDepth: 18, label: 'Mimo', aspectClass: 'aspect-square' },
};

// Editable poem/gift content is loaded via virtual:christmas-content (zero extra HTTP requests on boot).

const LANE_CONFIGS = [
  { id: 'lane-1', top: '8%', duration: '58s', delay: '-6s', direction: 'right' as const, baseOpacity: 0.28, sizeClass: 'text-[20px] sm:text-[23px]' },
  { id: 'lane-2', top: '27%', duration: '66s', delay: '-28s', direction: 'left' as const, baseOpacity: 0.24, sizeClass: 'text-[19px] sm:text-[22px]' },
  { id: 'lane-3', top: '50%', duration: '62s', delay: '-14s', direction: 'right' as const, baseOpacity: 0.22, sizeClass: 'text-[19px] sm:text-[21px]' },
  { id: 'lane-4', top: '72%', duration: '70s', delay: '-40s', direction: 'left' as const, baseOpacity: 0.26, sizeClass: 'text-[18px] sm:text-[21px]' },
  { id: 'lane-5', top: '87%', duration: '54s', delay: '-20s', direction: 'right' as const, baseOpacity: 0.21, sizeClass: 'text-[18px] sm:text-[20px]' },
];

const ROMAN_NUMERALS = ['I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII', 'IX', 'X'];
const STAMP_LABELS = ['NATAL POST', 'BOOK POST', 'CORREIO', 'NOITE DE PAZ', 'INVERNO'];

function parsePoemFiles(): Poem[] {
  const entries = Object.entries(poemTextModules)
    .filter(([filePath]) => !filePath.toUpperCase().includes('COMO-EDITAR'))
    .sort(([a], [b]) => a.localeCompare(b, 'pt-BR', { numeric: true }));

  return entries
    .map(([filePath, raw], idx): Poem | null => {
      const cleaned = raw.replace(/\r\n/g, '\n').trim();
      if (!cleaned) return null;
      const lines = cleaned
        .split('\n')
        .map((line) => line.trim())
        .filter(Boolean);
      if (lines.length === 0) return null;

      const fileName = filePath.split('/').pop()?.replace(/\.txt$/i, '') ?? `poema-${idx + 1}`;
      return {
        id: `${fileName}-${idx}`,
        title: fileName.replace(/[-_]+/g, ' '),
        lines,
        styleVariant: idx % 2 === 0 ? 'italic' : 'roman',
      };
    })
    .filter((poem): poem is Poem => poem !== null);
}

const ALL_POEMS = parsePoemFiles();

export const FLOATING_POEM_LANES: FloatingPoemLane[] = LANE_CONFIGS.map((lane, laneIdx) => {
  const lanePoems = ALL_POEMS.filter((_, poemIdx) => poemIdx % LANE_CONFIGS.length === laneIdx);
  return {
    ...lane,
    poems: lanePoems.length > 0 ? lanePoems : ALL_POEMS,
  };
});

function parsePasswordFile(raw: string): { password: string; hint?: string; recipientName?: string } {
  const lines = raw
    .replace(/\r\n/g, '\n')
    .split('\n')
    .map((line) => line.trim())
    .filter(Boolean);

  let password = '';
  let hint: string | undefined;
  let recipientName: string | undefined;

  for (const line of lines) {
    const upper = line.toUpperCase();
    if (upper.startsWith('DICA:')) {
      hint = line.slice(5).trim();
    } else if (upper.startsWith('SENHA:')) {
      password = line.slice(6).trim();
    } else if (upper.startsWith('NOME:') || upper.startsWith('PARA:')) {
      recipientName = line.slice(line.indexOf(':') + 1).trim();
    } else if (!password) {
      password = line;
    }
  }

  return { password, hint, recipientName };
}

function parsePackageSize(raw: string | null, fallback: PackageSize): PackageSize {
  if (!raw) return fallback;
  const normalized = normalizePassword(raw);
  if (normalized === 'livro' || normalized === 'alto' || normalized === 'quadrado' || normalized === 'envelope' || normalized === 'pequeno') {
    return normalized;
  }
  return fallback;
}

function sanitizeSafeUrl(url: string | undefined): string | undefined {
  if (!url) return undefined;
  const trimmed = url.trim();
  if (/^https?:\/\//i.test(trimmed)) return trimmed;
  return undefined;
}

function humanizeFileName(fileName: string): string {
  return fileName
    .replace(/\.[^.]+$/, '')
    .replace(/^\d+[-_\s]*/, '')
    .replace(/[-_]+/g, ' ')
    .replace(/^\w/, (c) => c.toUpperCase())
    .trim();
}

function parseRichTextFile(raw: string) {
  const lines = raw.replace(/\r\n/g, '\n').trim().split('\n');
  let title = '';
  let salutation = '';
  let closing = '';
  let signature = '';
  let linkUrl: string | undefined;
  let linkLabel: string | undefined;
  let wrapIndex: number | null = null;
  let sizeRaw: string | null = null;
  let isCutout = false;
  const bodyLines: string[] = [];

  for (const line of lines) {
    const trimmed = line.trim();
    const upper = trimmed.toUpperCase();

    if (upper.startsWith('TITULO:') || upper.startsWith('TÍTULO:')) {
      title = trimmed.slice(trimmed.indexOf(':') + 1).trim();
    } else if (upper.startsWith('SAUDACAO:') || upper.startsWith('SAUDAÇÃO:')) {
      salutation = trimmed.slice(trimmed.indexOf(':') + 1).trim();
    } else if (upper.startsWith('FECHAMENTO:')) {
      closing = trimmed.slice(trimmed.indexOf(':') + 1).trim();
    } else if (upper.startsWith('ASSINATURA:')) {
      signature = trimmed.slice(trimmed.indexOf(':') + 1).trim();
    } else if (upper.startsWith('LINK:') || upper.startsWith('URL:')) {
      linkUrl = trimmed.slice(trimmed.indexOf(':') + 1).trim();
    } else if (upper.startsWith('BOTAO:') || upper.startsWith('BOTÃO:')) {
      linkLabel = trimmed.slice(trimmed.indexOf(':') + 1).trim();
    } else if (upper.startsWith('EMBRULHO:')) {
      const num = parseInt(trimmed.slice(trimmed.indexOf(':') + 1).trim(), 10);
      if (!Number.isNaN(num) && num >= 1) {
        wrapIndex = num - 1;
      }
    } else if (upper.startsWith('TAMANHO:')) {
      sizeRaw = trimmed.slice(trimmed.indexOf(':') + 1).trim();
    } else if (
      upper.startsWith('RECORTE:') ||
      upper.startsWith('TRANSPARENTE:') ||
      upper.startsWith('SEM_FUNDO:')
    ) {
      const val = normalizePassword(trimmed.slice(trimmed.indexOf(':') + 1));
      isCutout = val === 'sim' || val === 'true' || val === '1' || val === 'yes';
    } else if (upper.startsWith('MENSAGEM:')) {
      bodyLines.push(trimmed.slice(trimmed.indexOf(':') + 1).trim());
    } else {
      bodyLines.push(line);
    }
  }

  // Auto-detect bare URL inside the body text if no explicit LINK: header was written
  if (!linkUrl) {
    const urlMatch = bodyLines.join('\n').match(/https?:\/\/[^\s]+/i);
    if (urlMatch) {
      linkUrl = urlMatch[0];
    }
  }

  const paragraphs = bodyLines
    .join('\n')
    .replace(/https?:\/\/[^\s]+/gi, '')
    .split(/\n\s*\n/)
    .map((p) => p.replace(/\n+/g, ' ').trim())
    .filter(Boolean);

  return {
    title,
    salutation,
    paragraphs,
    closing,
    signature,
    linkUrl: sanitizeSafeUrl(linkUrl),
    linkLabel,
    wrapIndex,
    sizeRaw,
    isCutout,
  };
}

function buildPersonBundles(): PersonBundle[] {
  const folderSet = new Set<string>();

  for (const key of Object.keys(allTextModules)) {
    const match = key.match(/\/src\/conteudo\/presentes\/([^/]+)\//);
    if (match && !match[1].toUpperCase().includes('COMO-EDITAR')) {
      folderSet.add(match[1]);
    }
  }
  for (const key of Object.keys(allImageModules)) {
    const match = key.match(/\/src\/conteudo\/presentes\/([^/]+)\//);
    if (match) {
      folderSet.add(match[1]);
    }
  }

  const sortedFolders = Array.from(folderSet).sort((a, b) =>
    a.localeCompare(b, 'pt-BR', { numeric: true })
  );

  return sortedFolders.map((folder, folderIdx) => {
    const prefix = `/src/conteudo/presentes/${folder}/`;
    const passRaw = allTextModules[`${prefix}senha.txt`] ?? '';
    const parsedPass = parsePasswordFile(passRaw);

    const items: GiftItem[] = [];
    const defaultSizes: PackageSize[] = ['envelope', 'livro', 'quadrado', 'alto', 'pequeno'];

    // 1. Root letter gift (texto.txt or carta.txt) + optional root imagem.*
    const rootTextRaw = allTextModules[`${prefix}carta.txt`] ?? allTextModules[`${prefix}texto.txt`];
    const rootImageEntry = Object.entries(allImageModules).find(([path]) => {
      if (!path.startsWith(prefix)) return false;
      const rel = path.slice(prefix.length);
      return !rel.includes('/');
    });

    if (rootTextRaw || rootImageEntry) {
      const parsed = parseRichTextFile(rootTextRaw ?? '');
      const wrapIdx =
        parsed.wrapIndex !== null
          ? parsed.wrapIndex % WRAPPING_PAPERS.length
          : folderIdx % WRAPPING_PAPERS.length;
      const type: GiftItemType = parsed.linkUrl ? 'link' : rootTextRaw ? 'carta' : 'imagem';
      const size = parsePackageSize(parsed.sizeRaw, type === 'carta' ? 'envelope' : 'quadrado');

      items.push({
        id: `${folder}-root`,
        type,
        size,
        roman: ROMAN_NUMERALS[items.length] ?? String(items.length + 1),
        title: parsed.title || (type === 'carta' ? 'Uma carta de Natal' : 'Presente especial'),
        salutation: parsed.salutation,
        paragraphs: parsed.paragraphs,
        closing: parsed.closing,
        signature: parsed.signature,
        image: type === 'carta' || !rootImageEntry?.[1] ? undefined : withBase(rootImageEntry[1]),
        imageAlt: parsed.title || 'Ilustração do presente de Natal',
        isCutout: parsed.isCutout,
        stampImage:
          type === 'carta' ? LETTER_STAMPS[folderIdx % LETTER_STAMPS.length] : undefined,
        linkUrl: parsed.linkUrl,
        linkLabel: parsed.linkLabel || 'Abrir presente',
        wrapping: WRAPPING_PAPERS[wrapIdx],
        stampLabel: STAMP_LABELS[items.length % STAMP_LABELS.length],
      });
    }

    // 2. Auto-detect all extra gifts inside itens/ (images, links, extra letters, or item subfolders)
    const itensPrefix = `${prefix}itens/`;
    const itemTexts = Object.entries(allTextModules)
      .filter(([path]) => path.startsWith(itensPrefix))
      .sort(([a], [b]) => a.localeCompare(b, 'pt-BR', { numeric: true }));
    const itemImages = Object.entries(allImageModules)
      .filter(([path]) => path.startsWith(itensPrefix))
      .sort(([a], [b]) => a.localeCompare(b, 'pt-BR', { numeric: true }));

    // Group direct files by base stem (strip optional "--suffix" so companion postcards pair with their photo), and subfolder files by subfolder name
    const grouped = new Map<
      string,
      {
        key: string;
        textRaw?: string;
        images: { url: string; name: string; isCompanion: boolean }[];
        imageName?: string;
        textName?: string;
      }
    >();

    for (const [path, raw] of itemTexts) {
      const rel = path.slice(itensPrefix.length);
      if (rel.toUpperCase().includes('COMO-EDITAR')) continue;
      const parts = rel.split('/');
      const stem = rel.replace(/\.txt$/i, '');
      const baseStem = stem.split('--')[0];
      const key = parts.length > 1 ? `dir:${parts[0]}` : `file:${baseStem}`;
      const existing = grouped.get(key) ?? { key, images: [] };
      existing.textRaw = raw;
      existing.textName = parts[parts.length - 1];
      grouped.set(key, existing);
    }

    for (const [path, url] of itemImages) {
      const rel = path.slice(itensPrefix.length);
      const parts = rel.split('/');
      const fileName = parts[parts.length - 1];
      const stem = rel.replace(/\.[^.]+$/, '');
      const isCompanion = stem.includes('--');
      const baseStem = stem.split('--')[0];
      const key = parts.length > 1 ? `dir:${parts[0]}` : `file:${baseStem}`;
      const existing = grouped.get(key) ?? { key, images: [] };
      existing.images.push({ url, name: fileName, isCompanion });
      if (!existing.imageName || !isCompanion) {
        existing.imageName = fileName;
      }
      grouped.set(key, existing);
    }

    const sortedGroups = Array.from(grouped.values()).sort((a, b) =>
      a.key.localeCompare(b.key, 'pt-BR', { numeric: true })
    );

    for (const entry of sortedGroups) {
      const orderedImages = [...entry.images]
        .sort((a, b) => {
          if (a.isCompanion !== b.isCompanion) return a.isCompanion ? 1 : -1;
          return a.name.localeCompare(b.name, 'pt-BR', { numeric: true });
        })
        .map((img) => withBase(img.url));
      const primaryImage = orderedImages[0];

      const parsed = entry.textRaw ? parseRichTextFile(entry.textRaw) : null;
      const fallbackName = humanizeFileName(entry.imageName ?? entry.textName ?? 'presente');

      // Automatic type detection: URL -> link, image -> imagem, text only -> carta
      const type: GiftItemType = parsed?.linkUrl
        ? 'link'
        : primaryImage
          ? 'imagem'
          : 'carta';

      const defaultSize =
        type === 'link'
          ? defaultSizes[(folderIdx + items.length + 2) % defaultSizes.length]
          : type === 'imagem'
            ? defaultSizes[(folderIdx + items.length + 1) % defaultSizes.length]
            : 'envelope';

      const wrapIdx =
        parsed && parsed.wrapIndex !== null
          ? parsed.wrapIndex % WRAPPING_PAPERS.length
          : (folderIdx + items.length) % WRAPPING_PAPERS.length;

      items.push({
        id: `${folder}-${entry.key.replace(/[^a-zA-Z0-9_-]/g, '-')}`,
        type,
        size: parsePackageSize(parsed?.sizeRaw ?? null, defaultSize),
        roman: ROMAN_NUMERALS[items.length] ?? String(items.length + 1),
        title: parsed?.title || fallbackName || `Presente ${items.length + 1}`,
        salutation: parsed?.salutation,
        paragraphs: parsed?.paragraphs ?? [],
        closing: parsed?.closing,
        signature: parsed?.signature,
        image: type === 'carta' ? undefined : primaryImage,
        images: type === 'imagem' && orderedImages.length > 0 ? orderedImages : undefined,
        imageAlt: parsed?.title || fallbackName,
        isCutout: parsed?.isCutout ?? false,
        stampImage:
          type === 'carta'
            ? LETTER_STAMPS[(folderIdx + items.length) % LETTER_STAMPS.length]
            : undefined,
        linkUrl: parsed?.linkUrl,
        linkLabel: parsed?.linkLabel || 'Abrir presente',
        wrapping: WRAPPING_PAPERS[wrapIdx],
        stampLabel: STAMP_LABELS[(folderIdx + items.length) % STAMP_LABELS.length],
      });
    }

    return {
      id: folder,
      password: parsedPass.password,
      recipientName: parsedPass.recipientName || `Presentes ${ROMAN_NUMERALS[folderIdx] ?? folderIdx + 1}`,
      hint: parsedPass.hint,
      items,
    };
  });
}

export const PERSON_BUNDLES: PersonBundle[] = buildPersonBundles();

export function normalizePassword(value: string): string {
  return value
    .trim()
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '');
}

export function findBundleByPassword(input: string): PersonBundle | null {
  const normalized = normalizePassword(input);
  if (!normalized) return null;

  return (
    PERSON_BUNDLES.find(
      (bundle) =>
        bundle.password.trim().length > 0 && normalizePassword(bundle.password) === normalized
    ) ?? null
  );
}
