<template>
	<div class="home-preview">




		<!-- 新闻资讯 -->
		<div id="animate_newsnews" class="news animate__animated">
			<div class="news_title_box">
				<span class="news_title">公告信息</span>
				<span class="news_subhead">{{'news'.toUpperCase()}}</span>
			</div>
			<div v-if="newsList.length" class="list list13 index-pv1">
				<div class="top">
					<div class="left">
						<template v-for="(item,index) in newsList">
							<div v-if="index < 3" @click="toDetail('newsDetail', item)" class="list-item animation-box">
								<div class="name">{{item.title}}</div>
								<div class="desc">{{item.introduction}}</div>
								<div class="time_item">
									<span class="icon iconfont icon-shijian21"></span>
									<span class="label">发布时间：</span>
									<span class="text">{{item.addtime.split(' ')[0]}}</span>
								</div>
								<div class="publisher_item">
									<span class="icon iconfont icon-geren16"></span>
									<span class="label">发布人：</span>
									<span class="text">{{item.name}}</span>
								</div>
								<div class="like_item">
									<span class="icon iconfont icon-zan10"></span>
									<span class="label">点赞：</span>
									<span class="text">{{item.thumbsupnum}}</span>
								</div>
								<div class="collect_item">
									<span class="icon iconfont icon-shoucang10"></span>
									<span class="label">收藏：</span>
									<span class="text">{{item.storeupnum}}</span>
								</div>
								<div class="view_item">
									<span class="icon iconfont icon-chakan2"></span>
									<span class="label">浏览次数：</span>
									<span class="text">{{item.clicknum}}</span>
								</div>
							</div>
						</template>
					</div>
					<div class="news-swiper13">
						<div v-if="newsList.length > 3" class="swiper-container newsSwiper13 new-list-13news">
							<div class="swiper-wrapper">
								<template v-for="(item,index) in newsList">
									<div v-if="index > 2 && index < 6" class="swiper-slide">
										<div class="list-item" @click="toDetail('newsDetail', item)">
											<img :src="baseUrl + item.picture">
											<div class="infoBox">
												<div class="name">{{item.title}}</div>
											</div>
										</div>
									</div>
								</template>
							</div>
							<!-- Add Pagination -->
							<div class="swiper-pagination"></div>
						</div>
					</div>
				</div>
				<div class="bottom" v-if="newsList.length > 6">
					<template v-for="(item,index) in newsList">
						<div v-if="index > 5" @click="toDetail('newsDetail', item)" class="list-item animation-box">
							<img :src="baseUrl + item.picture">
							<div class="name">{{item.title}}</div>
							<div class="desc">{{item.introduction}}</div>
							<div class="time_item">
								<span class="icon iconfont icon-shijian21"></span>
								<span class="label">发布时间：</span>
								<span class="text">{{item.addtime.split(' ')[0]}}</span>
							</div>
							<div class="publisher_item">
								<span class="icon iconfont icon-geren16"></span>
								<span class="label">发布人：</span>
								<span class="text">{{item.name}}</span>
							</div>
							<div class="like_item">
								<span class="icon iconfont icon-zan10"></span>
								<span class="label">点赞：</span>
								<span class="text">{{item.thumbsupnum}}</span>
							</div>
							<div class="collect_item">
								<span class="icon iconfont icon-shoucang10"></span>
								<span class="label">收藏：</span>
								<span class="text">{{item.storeupnum}}</span>
							</div>
							<div class="view_item">
								<span class="icon iconfont icon-chakan2"></span>
								<span class="label">浏览次数：</span>
								<span class="text">{{item.clicknum}}</span>
							</div>
						</div>
					</template>
				</div>
			</div>
			<div class="moreBtn" @click="moreBtn('news')">
				<span class="text">查看更多</span>
				<i class="icon iconfont icon-jinru"></i>
			</div>
		</div>
		<!-- 新闻资讯 -->
		<!-- 商品推荐 -->
		<div id="animate_recommendnewhouseinfo" class="recommend animate__animated">
			<div class="recommend_title_box">
				<span class="recommend_title">新房信息推荐</span>
				<span class="recommend_subhead">{{'newhouseinfo'.toUpperCase()}} RECOMMEND</span>
			</div>
			<div v-if="newhouseinfoRecommend.length" class="list list16 index-pv1">
				<div v-for="item,index in newhouseinfoRecommend" :key="index"  @click="toDetail('newhouseinfoDetail', item)" class="list-item animation-box">
					<div class="img">
						<img v-if="preHttp(item.imgurl)" :src="item.imgurl.split(',')[0]" alt="" />
						<img v-else :src="baseUrl + (item.imgurl?item.imgurl.split(',')[0]:'')" alt="" />
					</div>
					<div class="infoBox">
						<div class="info-left">
							<div class="name">{{item.lpname}}</div>
							<div class="name">户型:{{item.huxing}}</div>
							<div class="name">参考价(元/m²):{{item.ckprice}}</div>
							<div class="time_item">
								<span class="icon iconfont icon-shijian21"></span>
								<span class="label">发布时间：</span>
								<span class="text">{{item.addtime.split(' ')[0]}}</span>
							</div>
							<div class="collect_item">
								<span class="icon iconfont icon-shoucang10"></span>
								<span class="label">收藏：</span>
								<span class="text">{{item.storeupnum}}</span>
							</div>
							<div class="view_item">
								<span class="icon iconfont icon-chakan9"></span>
								<span class="label">浏览次数：</span>
								<span class="text">{{item.clicknum}}</span>
							</div>
						</div>
						<div class="desc" v-html="item.tags"></div>
					</div>
				</div>
			</div>
			<div class="moreBtn" @click="moreBtn('newhouseinfo')">
				<span class="text">查看更多</span>
				<i class="icon iconfont icon-jinru"></i>
			</div>
		</div>
		<!-- 商品推荐 -->
		<!-- 特价商品 -->
		<div id="animate_listnewhouseinfo" class="lists animate__animated">
			<div class="list_title_box">
				<span class="list_title">新房信息展示</span>
				<span class="list_subhead">{{'newhouseinfo'.toUpperCase()}} SHOW</span>
			</div>
			<div v-if="newhouseinfoList.length" class="list list16 index-pv1">
				<div v-for="item,index in newhouseinfoList" :key="index"  @click="toDetail('newhouseinfoDetail', item)" class="list-item animation-box">
					<div class="img">
						<img v-if="preHttp(item.imgurl)" :src="item.imgurl.split(',')[0]" alt="" />
						<img v-else :src="baseUrl + (item.imgurl?item.imgurl.split(',')[0]:'')" alt="" />
					</div>
					<div class="infoBox">
						<div class="info-left">
							<div class="name">{{item.lpname}}</div>
							<div class="name">户型:{{item.huxing}}</div>
							<div class="name">参考价(元/m²):{{item.ckprice}}</div>
							<div class="time_item">
								<span class="icon iconfont icon-shijian21"></span>
								<span class="label">发布时间：</span>
								<span class="text">{{item.addtime.split(' ')[0]}}</span>
							</div>
							<div class="collect_item">
								<span class="icon iconfont icon-shoucang10"></span>
								<span class="label">收藏：</span>
								<span class="text">{{item.storeupnum}}</span>
							</div>
							<div class="view_item">
								<span class="icon iconfont icon-chakan2"></span>
								<span class="label">浏览次数：</span>
								<span class="text">{{item.clicknum}}</span>
							</div>
						</div>
						<div class="desc" v-html="item.tags"></div>
					</div>
				</div>
			</div>
			<div class="moreBtn" @click="moreBtn('newhouseinfo')">
				<span class="text">查看更多</span>
				<i class="icon iconfont icon-gengduo1"></i>
			</div>
	

		</div>
		<!-- 特价商品 -->
	</div>
</template>

<script>
import 'animate.css'
import Swiper from "swiper";

	export default {
		//数据集合
		data() {
			return {
				baseUrl: '',
				newsList: [],
				newhouseinfoRecommend: [],

				newhouseinfoList: [],

				newListSwiper13news: null,



			}
		},
		created() {
			this.baseUrl = this.$config.baseUrl;
			this.getNewsList();
			this.getList();
		},
		mounted() {
			window.addEventListener('scroll', this.handleScroll)
			setTimeout(()=>{
				this.handleScroll()
			},100)
			
			this.swiperChanges()
		},
		beforeDestroy() {
			window.removeEventListener('scroll', this.handleScroll)
		},
		//方法集合
		methods: {
			swiperChanges() {
				if (this['newListSwiper13news']) this['newListSwiper13news'].destroy()
				setTimeout(()=>{
					this['newListSwiper13news'] = new Swiper(".new-list-13news", {"autoplay":{"delay":2500,"disableOnInteraction":false},"pagination":{"el":".swiper-pagination","clickable":true},"effect":"fade"})
				},750)
			},


			handleScroll() {
				let arr = [
					{id:'about',css:'animate__fadeInUp'},
					{id:'system',css:'animate__fadeInUp'},
					{id:'animate_recommendnewhouseinfo',css:'animate__fadeInUp'},
					{id:'animate_listnewhouseinfo',css:'animate__fadeInUp'},
					{id:'animate_newsnews',css:'animate__fadeInUp'},
				]
			
				for (let i in arr) {
					let doc = document.getElementById(arr[i].id)
					if (doc) {
						let top = doc.offsetTop
						let win_top = window.innerHeight + window.pageYOffset
						// console.log(top,win_top)
						if (win_top > top && doc.classList.value.indexOf(arr[i].css) < 0) {
							// console.log(doc)
							doc.classList.add(arr[i].css)
						}
					}
				}
			},
			preHttp(str) {
				return str && str.substr(0,4)=='http';
			},
			getNewsList() {
				let data = {
					page: 1,
					limit: 8,
					sort: 'addtime',
					order: 'desc'
				}
				this.$http.get('news/list', {params: data}).then(res => {
					if (res.data.code == 0) {
						this.newsList = res.data.data.list;
					
					}
				});
			},
			getList() {
				let autoSortUrl = "";
				let data = {}
				autoSortUrl = "newhouseinfo/autoSort";
				data = {
					page: 1,
					limit: 5,
				}
				this.$http.get(autoSortUrl, {params: data}).then(res => {
					if (res.data.code == 0) {
						this.newhouseinfoRecommend = res.data.data.list;
					}
				});
			
				data = {
					page: 1,
					limit: 4,
				}

				this.$http.get('newhouseinfo/list', {params: data}).then(res => {
					if (res.data.code == 0) {
						this.newhouseinfoList = res.data.data.list;
					}
				});
			},
			toDetail(path, item) {
				this.$router.push({path: '/index/' + path, query: {id: item.id}});
			},
			moreBtn(path) {
				this.$router.push({path: '/index/' + path});
			}
		}
	}
</script>

<style rel="stylesheet/scss" lang="scss" scoped>
	.home-preview {
		margin: 0px auto;
		flex-direction: column;
		background: none;
		display: flex;
		width: 100%;
		.news {
			padding: 50px 0 30px;
			margin: 0;
			background: url(http://codegen.caihongy.cn/20241121/b5ac7c8b429e458b90f5b06dfb37f2e3.jpg) fixed no-repeat center top / cover,#fff;
			width: 100%;
			border-color: #b7d57330;
			border-width: 1px 0;
			position: relative;
			border-style: solid;
			order: 8;
			.news_title_box {
				padding: 0px;
				margin: 0 0 20px;
				flex-direction: column;
				background: none;
				display: flex;
				width: 100%;
				justify-content: center;
				position: relative;
				text-align: left;
				.news_title {
					margin: 0 10px 0 0;
					color: #333;
					background: none;
					font-weight: 600;
					width: auto;
					font-size: 26px;
					line-height: 36px;
					text-align: center;
				}
				.news_subhead {
					margin: 0;
					color: #999;
					width: auto;
					font-size: 18px;
					line-height: 30px;
					text-align: center;
				}
			}
			.index-pv1 .animation-box:hover {
				transform: rotate(0deg) scale(1) skew(0deg, 0deg) translate3d(0px, 0px, 0px);
				-webkit-perspective: 1000px;
				perspective: 1000px;
				transition: 0.3s;
				z-index: 1;
			}
			.index-pv1 .animation-box img:hover {
				transform: rotate(0deg) scale(1) skew(0deg, 0deg) translate3d(0px, 0px, 0px);
				-webkit-perspective: 1000px;
				perspective: 1000px;
				transition: 0.3s;
			}
			.list13 {
				padding: 0;
				margin: 0 auto;
				color: #888;
				background: none;
				width: 80%;
				font-size: 14px;
				height: auto;
				.top {
					margin: 0 0 10px;
					background: none;
					display: flex;
					width: 100%;
					justify-content: space-between;
					height: auto;
					.left {
						padding: 0 0 0 20px;
						width: 50%;
						height: auto;
						order: 2;
						.list-item {
							cursor: pointer;
							border: 1px solid #eee;
							padding: 20px;
							margin: 0 0 16px;
							background: rgba(255,255,255,.9);
							width: 100%;
							height: auto;
							.name {
								overflow: hidden;
								color: #333;
								white-space: nowrap;
								font-weight: 600;
								width: 100%;
								font-size: 16px;
								line-height: 1.5;
								text-overflow: ellipsis;
							}
							.desc {
								margin: 5px 0;
								overflow: hidden;
								color: #666;
								width: 100%;
								font-size: 14px;
								line-height: 24px;
								height: 48px;
							}
							.time_item {
								padding: 0 10px 0 0;
								display: inline-block;
								.icon {
									margin: 0 2px 0 0;
									line-height: 1.5;
								}
								.label {
									display: none;
									line-height: 1.5;
								}
								.text {
									line-height: 1.5;
								}
							}
							.publisher_item {
								padding: 0 10px 0 0;
								display: inline-block;
								.icon {
									margin: 0 2px 0 0;
									line-height: 1.5;
								}
								.label {
									display: none;
									line-height: 1.5;
								}
								.text {
									line-height: 1.5;
								}
							}
							.like_item {
								padding: 0 10px 0 0;
								display: inline-block;
								.icon {
									margin: 0 2px 0 0;
									line-height: 1.5;
								}
								.label {
									display: none;
									line-height: 1.5;
								}
								.text {
									line-height: 1.5;
								}
							}
							.collect_item {
								padding: 0 10px 0 0;
								display: inline-block;
								.icon {
									margin: 0 2px 0 0;
									line-height: 1.5;
								}
								.label {
									display: none;
									line-height: 1.5;
								}
								.text {
									line-height: 1.5;
								}
							}
							.view_item {
								padding: 0 10px 0 0;
								display: inline-block;
								.icon {
									margin: 0 2px 0 0;
									line-height: 1.5;
								}
								.label {
									display: none;
									line-height: 1.5;
								}
								.text {
									line-height: 1.5;
								}
							}
						}
					}
					.news-swiper13 {
						width: 50%;
						height: auto;
						.swiper-slide {
							.list-item {
								width: 100%;
								position: relative;
								height: auto;
								img {
									cursor: pointer;
									object-fit: cover;
									display: block;
									width: 100%;
									height: 476px;
								}
								.infoBox {
									left: 0;
									bottom: 0;
									background: rgba(0, 0, 0, .5);
									width: 100%;
									position: absolute;
									.name {
										padding: 0 10px;
										overflow: hidden;
										color: #fff;
										white-space: nowrap;
										width: 100%;
										font-size: 16px;
										line-height: 44px;
										text-overflow: ellipsis;
									}
								}
							}
						}
						/deep/.swiper-pagination {
							left: 0;
							bottom: 10px;
							width: 100%;
							text-align: right;
							/deep/ span.swiper-pagination-bullet {
								border-radius: 100%;
								margin: 0 4px;
								background: #fff;
								display: inline-block;
								width: 10px;
								opacity: .3;
								height: 10px;
							}
							
							/deep/ span.swiper-pagination-bullet:hover {
								background: #b7d575;
								opacity: 1;
							}
							
							/deep/ span.swiper-pagination-bullet.swiper-pagination-bullet-active {
								background: #b7d575;
								opacity: 1;
							}
						}
					}
				}
				.bottom {
					margin: 20px 0 0;
					display: none;
					width: 100%;
					justify-content: space-between;
					height: auto;
					.list-item {
						cursor: pointer;
						background: #fff;
						width: 24%;
						position: relative;
						height: auto;
						img {
							object-fit: cover;
							display: block;
							width: 100%;
							height: 250px;
						}
						.name {
							padding: 0 10px;
							overflow: hidden;
							color: #333;
							white-space: nowrap;
							font-weight: 600;
							width: 100%;
							font-size: 15px;
							line-height: 30px;
							text-overflow: ellipsis;
						}
						.desc {
							padding: 0 10px;
							overflow: hidden;
							white-space: nowrap;
							width: 100%;
							line-height: 24px;
							text-overflow: ellipsis;
							height: 24px;
						}
						.time_item {
							padding: 0 0 0 10px;
							display: inline-block;
							.icon {
								margin: 0 2px 0 0;
								line-height: 1.5;
							}
							.label {
								display: none;
								line-height: 1.5;
							}
							.text {
								line-height: 1.5;
							}
						}
						.publisher_item {
							padding: 0 0 0 10px;
							display: inline-block;
							.icon {
								margin: 0 2px 0 0;
								line-height: 1.5;
							}
							.label {
								display: none;
								line-height: 1.5;
							}
							.text {
								line-height: 1.5;
							}
						}
						.like_item {
							padding: 0 0 0 10px;
							display: inline-block;
							.icon {
								margin: 0 2px 0 0;
								line-height: 1.5;
							}
							.label {
								display: none;
								line-height: 1.5;
							}
							.text {
								line-height: 1.5;
							}
						}
						.collect_item {
							padding: 0 0 0 10px;
							display: inline-block;
							.icon {
								margin: 0 2px 0 0;
								line-height: 1.5;
							}
							.label {
								display: none;
								line-height: 1.5;
							}
							.text {
								line-height: 1.5;
							}
						}
						.view_item {
							padding: 0 0 0 10px;
							display: inline-block;
							.icon {
								margin: 0 2px 0 0;
								line-height: 1.5;
							}
							.label {
								display: none;
								line-height: 1.5;
							}
							.text {
								line-height: 1.5;
							}
						}
					}
				}
			}
			.moreBtn {
				border: 1px solid #eee;
				cursor: pointer;
				padding: 0;
				margin: 20px auto;
				background: rgba(255,255,255,1);
				display: block;
				width: 120px;
				line-height: 32px;
				text-align: center;
				animation: fadeInUp 1s linear;
				.text {
					color: #333;
					font-size: 15px;
				}
				.icon {
					color: #333;
					font-size: 15px;
				}
			}
		}
		.recommend {
			padding: 50px 0 50px;
			margin: 0;
			background: url(http://codegen.caihongy.cn/20241118/666bdbcd87de48cc8681fc7c3ab8c447.jpg) no-repeat center top / cover,#fff;
			width: 100%;
			position: relative;
			order: 3;
			.recommend_title_box {
				padding: 0;
				margin: 0 auto;
				flex-direction: column;
				background: none;
				display: flex;
				width: 100%;
				align-items: center;
				position: relative;
				text-align: center;
				.recommend_title {
					margin: 0 10px 0 0;
					color: #333;
					background: none;
					font-weight: 600;
					width: auto;
					font-size: 26px;
					line-height: 40px;
					text-align: center;
				}
				.recommend_subhead {
					margin: 0;
					color: #999;
					width: auto;
					font-size: 18px;
					line-height: 40px;
					text-align: center;
				}
			}
			.index-pv1 .animation-box {
				transform: rotate(0deg) scale(1) skew(0deg, 0deg) translate3d(0px, 0px, 0px);
				z-index: initial;
			}
			
			.index-pv1 .animation-box:hover {
				transform: rotate(0deg) scale(1) skew(0deg, 0deg) translate3d(0px, 0px, 0px);
				-webkit-perspective: 1000px;
				perspective: 1000px;
				transition: 0.3s;
				z-index: 1;
			}
			
			.index-pv1 .animation-box img {
				transform: rotate(0deg) scale(1) skew(0deg, 0deg) translate3d(0px, 0px, 0px);
			}
			
			.index-pv1 .animation-box img:hover {
				transform: rotate(0deg) scale(1) skew(0deg, 0deg) translate3d(0px, 0px, 0px);
				-webkit-perspective: 1000px;
				perspective: 1000px;
				transition: 0.3s;
			}
			.list16 {
				padding: 0;
				margin: 40px auto 0;
				color: #333;
				background: none;
				display: flex;
				width: 80%;
				font-size: 14px;
				flex-wrap: wrap;
				height: auto;
				.list-item {
					border: 1px solid #eee;
					padding: 0;
					margin: 0 10px 20px;
					flex-direction: column;
					background: #fff;
					display: flex;
					width: calc(20% - 20px);
					position: relative;
					height: auto;
					.img {
						border: 0px solid #e8d1ad;
						padding: 10px;
						overflow: hidden;
						background: none;
						width: 100%;
						height: 200px;
						img {
							object-fit: cover;
							display: block;
							width: 100%;
							height: 100%;
						}
					}
					.infoBox {
						padding: 10px 10px;
						overflow: hidden;
						display: flex;
						width: 100%;
						height: auto;
						.info-left {
							padding: 0;
							width: 100%;
							line-height: 24px;
							.name {
								padding: 0 10px;
								overflow: hidden;
								color: #333;
								white-space: nowrap;
								font-weight: 600;
								width: 100%;
								font-size: 15px;
								line-height: 24px;
								text-overflow: ellipsis;
							}
							.price {
								padding: 0 10px;
								color: #f00;
								font-size: 16px;
								line-height: 2;
							}
							.time_item {
								padding: 0 10px;
								display: inline-block;
								.icon {
									margin: 0 2px 0 0;
									display: none;
								}
								.label {
								}
								.text {
								}
							}
							.publisher_item {
								padding: 0 10px;
								display: inline-block;
								.icon {
									margin: 0 2px 0 0;
									display: none;
								}
								.label {
								}
								.text {
								}
							}
							.like_item {
								padding: 0 10px;
								display: inline-block;
								.icon {
									margin: 0 2px 0 0;
									display: none;
								}
								.label {
								}
								.text {
								}
							}
							.collect_item {
								padding: 0 10px;
								display: inline-block;
								.icon {
									margin: 0 2px 0 0;
									display: none;
								}
								.label {
								}
								.text {
								}
							}
							.view_item {
								padding: 0 10px;
								display: inline-block;
								.icon {
									margin: 0 2px 0 0;
									display: none;
								}
								.label {
								}
								.text {
								}
							}
						}
						.desc {
							color: #666;
							flex: 1;
							display: none;
							font-size: 14px;
							line-height: 1.5;
						}
					}
				}
				.list-item:hover {
					cursor: pointer;
					border: 1px solid #b7d573;
					background: #b7d57320;
					.infoBox {
						.info-left {
							.name {
							}
							.price {
							}
							.time_item {
								.icon {
								}
								.label {
								}
								.text {
								}
							}
							.publisher_item {
								.icon {
								}
								.label {
								}
								.text {
								}
							}
							.like_item {
								.icon {
									color: #fff;
								}
								.label {
								}
								.text {
								}
							}
							.collect_item {
								.icon {
								}
								.label {
								}
								.text {
								}
							}
							.view_item {
								.icon {
								}
								.label {
								}
								.text {
								}
							}
						}
						.desc {
							color: #fff;
						}
					}
				}
			}
			.moreBtn {
				border: 1px solid #eee;
				cursor: pointer;
				padding: 0 20px;
				margin: 20px auto;
				background: #fff;
				display: block;
				width: 126px;
				line-height: 32px;
				text-align: center;
				animation: fadeInUp 1s linear;
				.text {
					color: #333;
					font-size: 15px;
				}
				.icon {
					color: #333;
					font-size: 15px;
				}
			}
		}
		.lists {
			padding: 40px 0 60px;
			margin: 0;
			background: url() no-repeat center center;
			width: 100%;
			position: relative;
			text-align: center;
			order: 4;
			.list_title_box {
				padding: 0px;
				margin: 0 0 30px;
				flex-direction: column;
				background: none;
				display: flex;
				width: 100%;
				align-items: center;
				position: relative;
				flex-wrap: wrap;
				text-align: center;
				.list_title {
					margin: 0;
					color: #333;
					background: none;
					font-weight: 600;
					width: auto;
					font-size: 26px;
					line-height: 30px;
					text-align: center;
				}
				.list_subhead {
					margin: 0;
					color: #999;
					background: none;
					width: auto;
					font-size: 18px;
					line-height: 36px;
					text-align: center;
				}
			}
			.index-pv1 .animation-box {
				transform: rotate(0deg) scale(1) skew(0deg, 0deg) translate3d(0px, 0px, 0px);
				z-index: initial;
			}
			
			.index-pv1 .animation-box:hover {
				transform: rotate(0deg) scale(1) skew(0deg, 0deg) translate3d(0px, 0px, 0px);
				-webkit-perspective: 1000px;
				perspective: 1000px;
				transition: 0.3s;
				z-index: 1;
			}
			
			.index-pv1 .animation-box img {
				transform: rotate(0deg) scale(1) skew(0deg, 0deg) translate3d(0px, 0px, 0px);
			}
			
			.index-pv1 .animation-box img:hover {
				transform: rotate(0deg) scale(1) skew(0deg, 0deg) translate3d(0px, 0px, 0px);
				-webkit-perspective: 1000px;
				perspective: 1000px;
				transition: 0.3s;
			}
			.list16 {
				padding: 0;
				margin: 30px auto 0;
				color: #666;
				background: none;
				display: flex;
				width: 80%;
				font-size: 14px;
				justify-content: space-between;
				flex-wrap: wrap;
				height: auto;
				.list-item {
					cursor: pointer;
					border: 1px solid #eee;
					padding: 10px;
					margin: 0 0 20px;
					background: #fff;
					display: flex;
					width: 49%;
					position: relative;
					height: auto;
					.img {
						border: 0px solid red;
						padding: 0;
						overflow: hidden;
						width: 200px;
						height: 200px;
						img {
							object-fit: cover;
							display: block;
							width: 100%;
							height: 100%;
						}
					}
					.infoBox {
						padding: 0 10px;
						overflow: hidden;
						flex: 1;
						display: flex;
						height: auto;
						.info-left {
							padding: 10px 0 0;
							flex: 1;
							width: 50%;
							line-height: 24px;
							text-align: left;
							.name {
								padding: 0 10px;
								overflow: hidden;
								color: #333;
								white-space: nowrap;
								font-weight: 600;
								width: 100%;
								font-size: 15px;
								line-height: 24px;
								text-overflow: ellipsis;
							}
							.price {
								padding: 5px 10px;
								color: #f00;
								font-size: 16px;
								line-height: 1.5;
							}
							.time_item {
								padding: 0 10px;
								display: inline-block;
								.icon {
									margin: 0 2px 0 0;
									display: none;
								}
								.label {
								}
								.text {
								}
							}
							.publisher_item {
								padding: 0 10px;
								display: inline-block;
								.icon {
									margin: 0 2px 0 0;
									display: none;
								}
								.label {
								}
								.text {
								}
							}
							.like_item {
								padding: 0 10px;
								display: inline-block;
								.icon {
									margin: 0 2px 0 0;
									display: none;
								}
								.label {
								}
								.text {
								}
							}
							.collect_item {
								padding: 0 10px;
								display: inline-block;
								.icon {
									margin: 0 2px 0 0;
									display: none;
								}
								.label {
								}
								.text {
								}
							}
							.view_item {
								padding: 0 10px;
								display: inline-block;
								.icon {
									margin: 0 2px 0 0;
									display: none;
								}
								.label {
								}
								.text {
								}
							}
						}
						.desc {
							color: #666;
							display: none;
							width: 50%;
							font-size: 14px;
							line-height: 1.5;
						}
					}
				}
				.list-item:hover {
					cursor: pointer;
					border: 1px solid #b7d573;
					background: #b7d57320;
					.infoBox {
						.info-left {
							.name {
								color: #333;
							}
							.price {
								color: #f00;
							}
							.time_item {
								.icon {
									color: #333;
								}
								.label {
									color: #333;
								}
								.text {
									color: #333;
								}
							}
							.publisher_item {
								.icon {
									color: #333;
								}
								.label {
									color: #333;
								}
								.text {
									color: #333;
								}
							}
							.like_item {
								.icon {
									color: #333;
								}
								.label {
									color: #333;
								}
								.text {
									color: #333;
								}
							}
							.collect_item {
								.icon {
									color: #333;
								}
								.label {
									color: #333;
								}
								.text {
									color: #333;
								}
							}
							.view_item {
								.icon {
									color: #333;
								}
								.label {
									color: #333;
								}
								.text {
									color: #333;
								}
							}
						}
						.desc {
							color: #fff;
						}
					}
				}
			}
			.moreBtn {
				border: 1px solid #eee;
				cursor: pointer;
				padding: 0 20px;
				margin: 20px auto 0;
				background: #fff;
				display: inline-block;
				width: auto;
				line-height: 36px;
				text-align: center;
				.text {
					color: #333;
					font-size: 15px;
				}
				.icon {
					color: #333;
					font-size: 15px;
				}
			}
		}
	}
</style>
