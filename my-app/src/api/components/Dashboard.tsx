import { useCallback, useEffect, useRef, useState } from "react";
import { iListItem } from "../types/listTypes";
import { useLazyFetchListQuery } from "../featuresApi/scrollListAPi";
import {AutoSizer, CellMeasurer, CellMeasurerCache, IndexRange, InfiniteLoader, List} from 'react-virtualized';
import PassportReader from "./ImageReader";

const cache = new CellMeasurerCache({
  fixedWidth:true,
  defaultHeight:30
})

export const Dashboard: React.FC = () => {
  const PAGE_LIMIT = 50;
  const [slicedData, setSlicedData] = useState<iListItem[]>([]);
  const [hasMore, setHasMore] = useState(true);
  const [fetchList, { isFetching }] = useLazyFetchListQuery();
  const [page, setPage] = useState(1);

  useEffect(() => {
    if (page === 1) fetchMore();
  }, []);

  const fetchMore = async () => {
    if (isFetching || !hasMore) return;
    const result = await fetchList({ page, limit: PAGE_LIMIT });
    const resp = result?.data;
    setSlicedData((prev) => [...prev, ...resp.slicedData]);
    setPage(resp?.nextPage);
    setHasMore(resp?.hasMore);
  };
    const isRowLoaded = ({index} : {index:number}) => index < slicedData.length;

  const loadMoreRows = async ()=>{
    if(!hasMore) return Promise.resolve([]);
    else await fetchMore();
    return[];
  }
  const rowRenderer = ({
    key,index,parent,style
  }:{key:string;index:number;parent:any,style:React.CSSProperties}) =>{
    const currentItem = slicedData[index];
    return(
      <CellMeasurer
        cache={cache}
        columnIndex={0}
        key={key}
        rowIndex= {index}
        parent={parent}
      >
        {({measure})=>(
          <div style={{...style,padding:10,boxSizing:"border-box"}}>
          {currentItem ? (
            <>
              <div className="font-bold">{currentItem?.name}</div>
              <div className="font-medium ">{currentItem?.desc}</div>
            </>
          ):(<>
            <div>Loading...</div>
          </>)}
        </div>
        )}
      </CellMeasurer>
    )
  }

  return (
    <div className="h-96">
      {/* <AutoSizer>{
        ({width,height}) => (
          <InfiniteLoader isRowLoaded={isRowLoaded} loadMoreRows={loadMoreRows} 
            rowCount={hasMore?slicedData?.length+1: slicedData?.length}
          >
            {({onRowsRendered,registerChild}) =>(
              <List
                width={width}
                height={height}
                deferredMeasurementCache={cache}
                rowHeight={cache.rowHeight}
                rowRenderer={rowRenderer}
                onRowsRendered={onRowsRendered}
                ref={registerChild}
                overscanRowCount={3}
                rowCount={slicedData.length}
              />
            )}

          </InfiniteLoader>
        )}
      </AutoSizer> */}
        <PassportReader />
    </div>
  );
};

export default Dashboard;
