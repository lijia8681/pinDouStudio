const { COLORS } = require('../../utils/mock.js');

const GRID_SIZE = 144;

Page({
  data: {
    grid: Array(GRID_SIZE).fill(''),
    colors: COLORS,
    selectedHex: COLORS[0].hex,
    selectedName: COLORS[0].name,
    beadCount: 0,
    progress: 0,
  },
  onLoad() {
    this.syncStats();
  },
  syncStats() {
    const grid = this.data.grid;
    const beadCount = grid.filter((c) => c).length;
    const progress = Math.min(100, Math.round((beadCount / 1024) * 100));
    this.setData({ beadCount, progress });
  },
  onCellTap(e) {
    const i = e.currentTarget.dataset.i;
    const { grid, selectedHex } = this.data;
    const next = [...grid];
    next[i] = next[i] === selectedHex ? '' : selectedHex;
    this.setData({ grid: next });
    this.syncStats();
  },
  selectColor(e) {
    const hex = e.currentTarget.dataset.hex;
    const name = e.currentTarget.dataset.name;
    this.setData({ selectedHex: hex, selectedName: name });
  },
  clearGrid() {
    this.setData({ grid: Array(GRID_SIZE).fill('') });
    this.syncStats();
  },
  goDiscover() {
    wx.reLaunch({ url: '/pages/discover/discover' });
  },
  goProfile() {
    wx.reLaunch({ url: '/pages/profile/profile' });
  },
  saveDraft() {
    wx.showToast({ title: '已保存草稿（演示）', icon: 'none' });
  },
  finishWork() {
    wx.showToast({ title: '演示环境', icon: 'none' });
  },
});
