export default defineAppConfig({
  pages: [
    'pages/home/index',
    'pages/product/index',
    'pages/staff/index',
    'pages/task/index',
    'pages/report/index',
    'pages/product-detail/index',
    'pages/scan/index',
    'pages/report-abnormal/index',
    'pages/transfer/index',
    'pages/transfer-detail/index',
    'pages/staff-detail/index',
    'pages/create-task/index',
    'pages/task-detail/index'
  ],
  window: {
    backgroundTextStyle: 'light',
    navigationBarBackgroundColor: '#165DFF',
    navigationBarTitleText: '智慧零售店长',
    navigationBarTextStyle: 'white',
    backgroundColor: '#F5F6F7'
  },
  tabBar: {
    color: '#86909C',
    selectedColor: '#165DFF',
    backgroundColor: '#FFFFFF',
    borderStyle: 'black',
    list: [
      {
        pagePath: 'pages/home/index',
        text: '首页'
      },
      {
        pagePath: 'pages/product/index',
        text: '商品'
      },
      {
        pagePath: 'pages/task/index',
        text: '任务'
      },
      {
        pagePath: 'pages/staff/index',
        text: '人员'
      },
      {
        pagePath: 'pages/report/index',
        text: '报表'
      }
    ]
  }
})
