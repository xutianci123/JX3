import request from '@/utils/request'


/**================================================== 资金流水记录 ===================================================================**/ 
// 查询资金流水记录
export function capitalJournal(query) {
    return request({
      url: '/capital/capitalJournal/list',
      method: 'get',
      params: query
    })
  }
   // 批量新增活动规则关联商品
  export function addruleBatch(data) {
    return request({
      url: '/activity/ruleCommodity/addBatch',
      method: 'post',
      data: data
    })
  }
  export function updateRulesGoods(data) {
  return request({
    url: '/activity/ruleCommodity',
    method: 'put',
    data: data
  })
}
// 删除满即送
export function delRulesGoods(id) {
  return request({
    url: '/activity/ruleCommodity/' + id,
    method: 'delete'
  })
}