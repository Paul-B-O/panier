interface LoadMoreProps {
    loaded: number;
    total: number;
    hasMore: boolean;
    isLoading: boolean;
    onLoadMore: () => void;
}

export default function LoadMore(props: LoadMoreProps) {
    return (<>
        <p>{props.loaded} of {props.total} products loaded</p>
        {props.hasMore && (<button disabled={props.isLoading} onClick={props.onLoadMore}>{props.isLoading ? "Loading..." : "Load more"}</button>)}
    </>)
}