const { MOCK_ARTWORKS } = require('../../utils/mock.js');

Page({
  data: {
    featured: MOCK_ARTWORKS[0],
    rest: MOCK_ARTWORKS.slice(1),
    categories: [
      { label: '动物', color: '#7cf6ec' },
      { label: '动漫', color: '#dfe3e6' },
      { label: '家居', color: '#fee56c' },
      { label: '像素', color: '#dfe3e6' },
      { label: '更多', color: '#abadaf' },
    ],
  },
  openDetail(e) {
    const id = e.currentTarget.dataset.id;
    wx.navigateTo({ url: `/pages/detail/detail?id=${id}` });
  },
  goEditor() {
    wx.reLaunch({ url: '/pages/editor/editor' });
  },
  goProfile() {
    wx.reLaunch({ url: '/pages/profile/profile' });
  },
});
