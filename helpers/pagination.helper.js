module.exports=(objectPagination, countTask, query)=>{
    if (query.page){
        objectPagination.currentPage=query.page;    
    }

    if (query.limit){
        objectPagination.limitTask=query.limit;    
    }

    objectPagination.skip=(objectPagination.currentPage - 1)* objectPagination.limitTask;
    objectPagination.totalPage= Math.ceil(countTask / objectPagination.limitTask);

    return objectPagination;

}