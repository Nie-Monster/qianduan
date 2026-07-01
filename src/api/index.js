import request from '../utils/request'

// 登录
export function login(data) {
  return request({
    url: '/admin/login',
    method: 'post',
    data
  })
}

// 获取管理员信息
export function getAdminInfo() {
  return request({
    url: '/admin/admin',
    method: 'get'
  })
}

// 分类列表
export function getCategoryList() {
  return request({
    url: '/admin/category/list',
    method: 'get'
  })
}

// 商品列表
export function getGoodsList(params) {
  return request({
    url: '/admin/goods/list',
    method: 'get',
    params
  })
}

// 查询单个商品
export function getGoodsDetail(id) {
  return request({
    url: '/admin/goods',
    method: 'get',
    params: { id }
  })
}
