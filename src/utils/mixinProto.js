export function mixinProto(Vue) {
  Vue.prototype.$hasAuthorityCode = function (sourceStr) {
    const codeList = JSON.parse(JSON.stringify(window.EWebPlat?.store?.getters?.authCodeArr || [])) || [];
    const code = sourceStr.split(":").map((item, index) => index > 0 ? item.slice(0, 1).toUpperCase() + item.slice(1) : item).join("");
    return codeList.includes(code);
  };
  Vue.directive('loadmore', {
    bind(el, binding) {
      let p = 0;
      let t = 0;
      let down = true;
      let debounceTimeout = null;
      let selectWrap = el.querySelector('.el-table__body-wrapper') || el.querySelector('.infinite-list');
      const handleScroll = function () {
        // 判断是否向下滚动
        p = this.scrollTop;
        down = t < p;
        t = p;
        // 判断是否到底
        const sign = 0;
        const scrollDistance = this.scrollHeight - this.scrollTop - this.clientHeight;
        if (scrollDistance <= sign && down) {
          binding.value('down');
        } else if (p === 0) {
          binding.value('up');
        }
      };
      const debounceHandleScroll = function () {
        if (debounceTimeout) clearTimeout(debounceTimeout);
        debounceTimeout = setTimeout(() => handleScroll.call(this), 200); // 200ms 防抖时间
      };
      selectWrap.addEventListener('scroll', debounceHandleScroll);
    }
  });
}
