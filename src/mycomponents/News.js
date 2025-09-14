import React, { useEffect, useState} from 'react' 
import NewsItem from './NewsItem';
import Spinner from './Spinner';
import PropTypes from 'prop-types'
import InfiniteScroll from 'react-infinite-scroll-component';

export default function News(props) {
  const [articles, setArticles] = useState([])
  // eslint-disable-next-line
  const [loading, setLoading] = useState(true)
  const [page, setPage] = useState(1)
  const [totalResults, setTotalResults] = useState(0)

  
  const capFirstLetter = (string)=>{
    return string.charAt(0).toUpperCase() + string.slice(1)
  }
  document.title = `${capFirstLetter(props.category)} - "MetroMinute"`


  const updateNews = async () =>{
    props.setProgress(10);
    let url = `https://newsapi.org/v2/top-headlines?country=${props.country}&category=${props.category}&apiKey=${props.apikey}&page=${page}&pagesize=${props.pageSize}`;
    setLoading(true)
    let data = await fetch(url)
    props.setProgress(30);
    let parsedData = await data.json()
    props.setProgress(70);
    // console.log(parsedData)
    setArticles(parsedData.articles)
    setLoading(false)
    setTotalResults(parsedData.totalResults)
    props.setProgress(100);
  } 

 
  useEffect(()=>{
    updateNews()
    // eslint-disable-next-line
  },[]);
 

  // handlePrevClick =async () =>{
  //  setPage(page-1)
  //   updateNews()
  // }  
  // handleNextClick = async () =>{
  //  setPage(page+1)
  //   updateNews()
  // }

  const fetchMoreData = async() => {
    // eslint-disable-next-line
     const nextPage = page + 1;
    setPage(page+1)
    let url = `https://newsapi.org/v2/top-headlines?country=${props.country}&category=${props.category}&apiKey=${props.apikey}&page=${page}&pagesize=${props.pageSize}`;
   
    let data = await fetch(url)
    let parsedData = await data.json()
    // console.log(parsedData)
    setArticles(articles.concat(parsedData.articles))
    setTotalResults(parsedData.totalResults)
  };
  return (
      <>
        <h2 className='text-center my-4'> MetroMinute - Top {capFirstLetter(props.category)} Category Headlines </h2>
        {/* {loading &&  <Spinner/>}  also write (!loading &&) before map function */}
        <InfiniteScroll
          dataLength={articles?.length ||0}
          next={fetchMoreData}
          // hasMore={articles.length !== totalResults}
          hasMore={Array.isArray(articles) && articles.length < totalResults}
          loader={<Spinner/>}> 
          <div className="container">
              <div className="row">
              {Array.isArray(articles) && articles.map((el, index) => (
                <div className="col-md-4" key={index}>
                  <NewsItem
                    title={el.title || ""}
                    description={el.description || "Click below to know more"}
                    imageUrl={el.urlToImage}
                    newsUrl={el.url}
                    author={el.author}
                    date={el.publishedAt}
                    source={el.source?.name || "Unknown"}
                  />
                </div>
              ))}

                {/* {articles.map((el,index) => {
                  return (
                    <div className="col-md-4" key={index}>
                      <NewsItem  title={el.title?el.title:""} description={el.description?el.description:"click below to Know more"} imageUrl={el.urlToImage} newsUrl={el.url} author={el.author} date={el.publishedAt} source={el.source.name}/> 
                    </div>
                    
                  );
                })}        */}
              </div>
            </div>
        </InfiniteScroll>
            {/* <div className="d-flex justify-content-between my-4" >
              <button disabled={page<=1} type="button" className="btn btn-secondary" onClick={handlePrevClick}>&larr; Previous Page</button>
              <button disabled={page+1 > Math.ceil(totalResults/props.pageSize )} type="button" className="btn btn-info" onClick={handleNextClick}>Next Page &rarr;</button>
            </div> */}
          
      </>
  )
  
}


  News.defaultProps = {
    country: "us",
    pageSize: 6,
    category: 'sports'
  }
  News.propTypes = {
    country : PropTypes.string,
    pageSize: PropTypes.number,
    category : PropTypes.string,
  }
