module.exports=(query)=>{
    let searchObj={
        keyword:"",
        regex:""
    }

    if (query.keyword){
        searchObj.keyword=query.keyword;
        searchObj.regex= new RegExp(searchObj.keyword,"i");
    }

    return searchObj;

}