// Shared prices, coordinates and slugs are projected once per record.
const fields = '"slug":slug.current,title,body,"image":image.asset->url';
export const contentQuery = `{
 "settings":*[_type=="siteSettings" && _id=="siteSettings"][0]{title,email,phone,seo,"navigation":navigation[]->{title,route},"socials":socials[]->{title,url}},
 "homepage":*[_type=="homepage" && _id=="homepage"][0]{title,seo,"slides":slides[]->{title,videoPublicId,line1,line2,action,route,"image":image.asset->url},"products":products[]->slug.current,"spaces":spaces[]->slug.current,"posts":posts[]->slug.current},
 "productCategories":*[_type=="menuCategory"]|order(title.ru asc){"slug":slug.current,title},
 "postCategories":*[_type=="journalCategory"]|order(title.ru asc){"slug":slug.current,title},
 "products":*[_type=="menuItem"]|order(featured desc,title.ru asc){${fields},"category":category->slug.current,featured,priceKzt,available},
 "spaces":*[_type=="location"]|order(title.ru asc){${fields},demo,address,hours,"details":details[defined(image.asset->url)]{"image":image.asset->url,caption},"coordinates":select(defined(coordinates)=>[coordinates.lng,coordinates.lat])},
 "articles":*[_type=="journalPost"]|order(date desc){${fields},"category":category->slug.current,featured,date,blocks,seo}
}`;
