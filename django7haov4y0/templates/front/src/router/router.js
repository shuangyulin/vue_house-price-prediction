import VueRouter from 'vue-router'
//引入组件
import Index from '../pages'
import Home from '../pages/home/home'
import Login from '../pages/login/login'
import Register from '../pages/register/register'
import Center from '../pages/center/center'
import Storeup from '../pages/storeup/list'
import News from '../pages/news/news-list'
import NewsDetail from '../pages/news/news-detail'
import payList from '../pages/pay'

import yonghuList from '../pages/yonghu/list'
import yonghuDetail from '../pages/yonghu/detail'
import yonghuAdd from '../pages/yonghu/add'
import newhouseinfoList from '../pages/newhouseinfo/list'
import newhouseinfoDetail from '../pages/newhouseinfo/detail'
import newhouseinfoAdd from '../pages/newhouseinfo/add'
import reviewsList from '../pages/reviews/list'
import reviewsDetail from '../pages/reviews/detail'
import reviewsAdd from '../pages/reviews/add'
import newhouseinfoforecastList from '../pages/newhouseinfoforecast/list'
import newhouseinfoforecastDetail from '../pages/newhouseinfoforecast/detail'
import newhouseinfoforecastAdd from '../pages/newhouseinfoforecast/add'
import newstypeList from '../pages/newstype/list'
import newstypeDetail from '../pages/newstype/detail'
import newstypeAdd from '../pages/newstype/add'
import discussnewhouseinfoList from '../pages/discussnewhouseinfo/list'
import discussnewhouseinfoDetail from '../pages/discussnewhouseinfo/detail'
import discussnewhouseinfoAdd from '../pages/discussnewhouseinfo/add'

const originalPush = VueRouter.prototype.push
VueRouter.prototype.push = function push(location) {
	return originalPush.call(this, location).catch(err => err)
}

//配置路由
export default new VueRouter({
	routes:[
		{
      path: '/',
      redirect: '/index/home'
    },
		{
			path: '/index',
			component: Index,
			children:[
				{
					path: 'home',
					component: Home
				},
				{
					path: 'center',
					component: Center,
				},
				{
					path: 'pay',
					component: payList,
				},
				{
					path: 'storeup',
					component: Storeup
				},
				{
					path: 'news',
					component: News
				},
				{
					path: 'newsDetail',
					component: NewsDetail
				},
				{
					path: 'yonghu',
					component: yonghuList
				},
				{
					path: 'yonghuDetail',
					component: yonghuDetail
				},
				{
					path: 'yonghuAdd',
					component: yonghuAdd
				},
				{
					path: 'newhouseinfo',
					component: newhouseinfoList
				},
				{
					path: 'newhouseinfoDetail',
					component: newhouseinfoDetail
				},
				{
					path: 'newhouseinfoAdd',
					component: newhouseinfoAdd
				},
				{
					path: 'reviews',
					component: reviewsList
				},
				{
					path: 'reviewsDetail',
					component: reviewsDetail
				},
				{
					path: 'reviewsAdd',
					component: reviewsAdd
				},
				{
					path: 'newhouseinfoforecast',
					component: newhouseinfoforecastList
				},
				{
					path: 'newhouseinfoforecastDetail',
					component: newhouseinfoforecastDetail
				},
				{
					path: 'newhouseinfoforecastAdd',
					component: newhouseinfoforecastAdd
				},
				{
					path: 'newstype',
					component: newstypeList
				},
				{
					path: 'newstypeDetail',
					component: newstypeDetail
				},
				{
					path: 'newstypeAdd',
					component: newstypeAdd
				},
				{
					path: 'discussnewhouseinfo',
					component: discussnewhouseinfoList
				},
				{
					path: 'discussnewhouseinfoDetail',
					component: discussnewhouseinfoDetail
				},
				{
					path: 'discussnewhouseinfoAdd',
					component: discussnewhouseinfoAdd
				},
			]
		},
		{
			path: '/login',
			component: Login
		},
		{
			path: '/register',
			component: Register
		},
	]
})
