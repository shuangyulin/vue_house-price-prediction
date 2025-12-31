# 数据容器文件

import scrapy

class SpiderItem(scrapy.Item):
    pass

class NewhouseinfoItem(scrapy.Item):
    # 楼盘名称
    lpname = scrapy.Field()
    # 图片
    imgurl = scrapy.Field()
    # 地址
    address = scrapy.Field()
    # 户型
    huxing = scrapy.Field()
    # 最小面积(㎡)
    minarea = scrapy.Field()
    # 最大面积(㎡)
    maxarea = scrapy.Field()
    # 参考价(元/m²)
    ckprice = scrapy.Field()
    # 标签信息
    tags = scrapy.Field()
    # 详情地址
    detailurl = scrapy.Field()

class ReviewsItem(scrapy.Item):
    # 楼盘ID
    loupanid = scrapy.Field()
    # 点评标签
    tagname = scrapy.Field()
    # 点评量
    tagcount = scrapy.Field()

