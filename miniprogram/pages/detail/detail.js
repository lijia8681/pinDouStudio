const { findArtwork } = require('../../utils/mock.js');

Page({
  data: {
    artwork: null,
  },
  onLoad(options) {
    const id = options.id || '1';
    const artwork = findArtwork(id);
    wx.setNavigationBarTitle({ title: artwork.title });
    this.setData({ artwork });
  },
  goBack() {
    wx.navigateBack({ delta: 1 });
  },
});
