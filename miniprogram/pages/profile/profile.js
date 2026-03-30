const { MOCK_USER, MOCK_ARTWORKS } = require('../../utils/mock.js');

Page({
  data: {
    user: MOCK_USER,
    activeTab: 'creations',
    artworks: MOCK_ARTWORKS,
  },
  setTab(e) {
    this.setData({ activeTab: e.currentTarget.dataset.tab });
  },
  openDetail(e) {
    const id = e.currentTarget.dataset.id;
    wx.navigateTo({ url: `/pages/detail/detail?id=${id}` });
  },
  goDiscover() {
    wx.reLaunch({ url: '/pages/discover/discover' });
  },
  goEditor() {
    wx.reLaunch({ url: '/pages/editor/editor' });
  },
});
