export interface ListResp {
    data:[],
    page:number,
    limit:number,
    total:number,
    hasMore:boolean,
    nextPage:number,        
}

export interface iListItem {
    id:number,
    name:string,
    desc:string
}