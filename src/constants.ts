import { Artwork, BeadColor, UserProfile } from './types';

export const COLORS: BeadColor[] = [
  { id: 'rose', name: '玫瑰红', hex: '#a8275a' },
  { id: 'forest', name: '森林绿', hex: '#006761' },
  { id: 'lemon', name: '柠檬黄', hex: '#fee56c' },
  { id: 'sakura', name: '樱花粉', hex: '#ff709f' },
  { id: 'black', name: '玄武黑', hex: '#2c2f31' },
  { id: 'pearl', name: '珍珠白', hex: '#ffffff' },
  { id: 'coffee', name: '咖啡褐', hex: '#5c4f00' },
  { id: 'mint', name: '薄荷青', hex: '#7cf6ec' },
  { id: 'pomegranate', name: '石榴红', hex: '#b41340' },
  { id: 'slate', name: '石板灰', hex: '#abadaf' },
];

export const MOCK_USER: UserProfile = {
  name: 'Alex Pixelstone',
  avatar: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDw1Ihg9CutF1yoJiECBO0F9RpN-Ka43OMOKvJrvC7KZPwjX8djhvIdi77Vqcu-Z-SCGt154aM8o64XAbJzG40nH-KtXVUEwWz-3pOLF9lRbEGCVe4UtxaDRk0-ho8cdmMA8huf4T6pTfQRx6NO7QZNiQmxhzxGrDPmuPvOyr-7s276Tkg4OF-C56iqA5ppzCjTsNWFkbUuja8Pp8HJGcqp5Le1DdiC5o0TNn__V5y-xPFc_wrA7g2TCQ_MEqRLOdjUVSW3ARqyihr3',
  level: 12,
  creations: 42,
  followers: '1.2k',
  favorites: 850,
  bio: 'Turning colorful beads into pixelated dreams. Perler artist since 2021. ✨',
};

export const MOCK_ARTWORKS: Artwork[] = [
  {
    id: '1',
    title: '繁花入梦',
    artist: '夏日微风',
    artistAvatar: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCXtV_AKOSg68TlxWPymfElVYK_pwwHIaWvgMOIiBZ74DTwD7DHmQQ4YrbCmld-5F9vTrqyH0wwzE1gQPe5RPFT18IeJJWZozzhiutf6VgOfQMIRpTSyJ7l7jMOiRNBRHtPspVc-yYPtRjiQLGyH4tmUS_bQEl_oL3DZ6gjgmUw7LrvYbjtMG204ApU9hRjgcEyb8i5VvpznJH4rH6I7sy8KA5yiOSQ25FpXfbMZ1ULILHrK26HoFQb8K-GDgHfhT8cSLuATgtTywPS',
    description: '这件作品灵感来源于清晨薄雾中的花园。通过渐变色调的拼豆组合，展现出花瓣层叠的细腻感与梦幻氛围。适合作为家居挂件或桌面摆件。',
    imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBOldDm3LrNtFEjdo_03fjngmpNtWo9zTF_sxvzv43iAGXODfADNksHW961RUbnx3gaws8crxTJyNiWLd4RgBoVJwlzOrW6_HbH5jAh3rsZdjNCU3xVzcNkeyOexGKReJ59Gr1GwRiwG8uHeTxG7MFcznCL2oMTxFI6QG037xOILLg6ITvMUDwxvrH1av1ifDTDWr7pK48m_6c3Ch7sssmRM7WHP-0hwKflDic__8fLaqechQsf6iRxOL_xP_BSLsRvIDm5lXeqfJBe',
    size: '32x32',
    beadCount: 1024,
    likes: 248,
    status: 'Latest',
    materials: [
      { id: 'rose', name: '胭脂红', hex: '#a8275a', count: 248 },
      { id: 'sakura', name: '梦幻粉', hex: '#ff709f', count: 312 },
      { id: 'forest', name: '湖水绿', hex: '#006761', count: 186 },
      { id: 'lemon', name: '柠檬黄', hex: '#fee56c', count: 278 },
    ],
  },
  {
    id: '2',
    title: '软糯猫咪图集',
    artist: 'CraftyCat',
    artistAvatar: '',
    description: 'Minimalist perler bead art of a cute pixelated cat using pastel colors on a soft blue background.',
    imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBFg4kFBIfAQRNvVdvI2GJAumOX96dCgXX9a7pjcKSNWIyMkGcIYpWP6lsLZEUSbW6Da01eQ74J6E0h2DLLHtupvefpwjvQXLXIN7W9YB_NYJGZambVfQiEWtZyknBFHZ4DvnlfOZ9QhqLGeZGU4te-QNGzoup0xqo1qB-bJwBB66okZBsBAL8rDglTUwGfwz06dWkQCOEGC8yMmzHJr0i2C-ZxdND81XGVrKM4gMnFddZGobH6bRukVJCDo84W4QDMWjZwHYMx4Zdh',
    size: '16x16',
    beadCount: 256,
    likes: 450,
    status: 'Completed',
    materials: [],
  },
  {
    id: '3',
    title: '赛博霓虹几何',
    artist: 'BeadMaster',
    artistAvatar: '',
    description: 'Vibrant geometric pixel art pattern with neon colors, abstract design for perler beads.',
    imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDIyFoICr-4_wuduEhYpivwxU0-2cDIfEKyPuSc6Zq-_oz15_zUEVsYwmwp7dRMaFn6qFc4VYtxXZMRK2PaWsLW-dxvAzOQQvvfqyiIpiIrcCTtxxEf2LA45HJHiUwQQBA7jq_NEWzloCx3hK43aTgbqdzNliSuKTxy1OaPrjItOUDHcCT2MdAlO-WR8wK0xc4LwxFVJmyBFCwpglFX_gbi_6o3FwngPMbLAIIsJVgIGu9zDjyRSaHkjUYnXSoEg67WeOD3AF3b5TXz',
    size: '48x48',
    beadCount: 2304,
    likes: 892,
    status: 'Completed',
    materials: [],
  },
];
