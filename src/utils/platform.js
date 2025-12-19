export default {
    data: [
        { code: 'gdt_parent', name: '广点通', maxHourLevel: 3, maxDayLevel: 4, hasAccount: true, hasReport: false},
        { code: 'gdt', name: '广点通', maxHourLevel: 3, maxDayLevel: 4, hasAccount: false, hasReport: true },
        { code: 'gdt_v1', name: '广点通-搜索广告', maxHourLevel: 2, maxDayLevel: 2, hasAccount: false, hasReport: true },
        { code: 'oceanengine_ad', name: '巨量广告', maxHourLevel: 3, maxDayLevel: 3, hasAccount: true, hasReport: true},
        { code: 'oceanengine_qc_parent', name: '巨量千川', maxHourLevel: 3, maxDayLevel: 3, hasAccount: true, hasReport: false},
        { code: 'oceanengine_qc', name: '巨量千川', maxHourLevel: 3, maxDayLevel: 3, hasAccount: false, hasReport: true},
        { code: 'oceanengine_qc_goal_live', name: '巨量千川-全域直播', maxHourLevel: 0, maxDayLevel: 1, hasAccount: false, hasReport: true},
        { code: 'oceanengine_qc_goal_video', name: '巨量千川-商品全域', maxHourLevel: 0, maxDayLevel: 1, hasAccount: false, hasReport: true},
        { code: 'oceanengine_local', name: '巨量本地推', maxHourLevel: 3, maxDayLevel: 3, hasAccount: true, hasReport: true},
        { code: 'baidu', name: '百度营销', maxHourLevel: 3, maxDayLevel: 3, hasAccount: true, hasReport: false},
        { code: 'baidu_search', name: '百度搜索', maxHourLevel: 3, maxDayLevel: 3, hasAccount: false, hasReport: true},
        { code: 'baidu_feed', name: '百度信息流', maxHourLevel: 3, maxDayLevel: 3, hasAccount: false, hasReport: true},
        { code: 'baidu_ec', name: '百度电商', maxHourLevel: 2, maxDayLevel: 2, hasAccount: false, hasReport: true},
        { code: 'xiaonghongshu_jg', name: '小红书聚光', maxHourLevel: 4, maxDayLevel: 4, hasAccount: true, hasReport: true},
        { code: 'xiaonghongshu_cf', name: '小红书乘风', maxHourLevel: 2, maxDayLevel: 3, hasAccount: true, hasReport: true},
        { code: 'bilibili', name: 'B站', maxHourLevel: 4, maxDayLevel: 4, hasAccount: true, hasReport: true},
        { code: 'kuaishou_dsp', name: '快手-磁力引擎', maxHourLevel: 4, maxDayLevel: 4, hasAccount: true, hasReport: true},

        { code: 'kuaishou_esp_parent', name: '快手-磁力金牛', maxHourLevel: 4, maxDayLevel: 4, hasAccount: true, hasReport: false},
        { code: 'kuaishou_esp', name: '快手-磁力金牛', maxHourLevel: 4, maxDayLevel: 4, hasAccount: false, hasReport: true},
        { code: 'kuaishou_esp_goods', name: '快手磁力金牛-商品', maxHourLevel: 0, maxDayLevel: 4, hasAccount: false, hasReport: true},
        { code: 'kuaishou_esp_live', name: '快手磁力金牛-直播', maxHourLevel: 0, maxDayLevel: 4, hasAccount: false, hasReport: true},
      ],
      getName(code) {
        let name = this.data.find(item => item.code === code)?.name;
        return name ? name : '未知'
      },
      getMaxDayLevel(code){
        let level = this.data.find(item => item.code === code)?.maxDayLevel;
        return level ? level : 0
      },
      getMaxHourLevel(code){
        let level = this.data.find(item => item.code === code)?.maxHourLevel;
        return level ? level : 0
      }
}
