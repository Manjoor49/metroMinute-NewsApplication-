import React from 'react'
export default function NewsItem (props){
 
    let {title, description, imageUrl, newsUrl, author, date, source}= props; 
    return (
      // eslint-disable-next-line 
      <div className='my-3'> 
        <div className="card" >
          <span className="position-absolute top-0  translate-middle badge rounded-pill bg-danger" style={{left:'50%' ,zIndex:'1'}}>
            {source}
            
          </span>
          <img src={!imageUrl?"https://images.axios.com/913x50CnGaWC0FUPnKOGLD4uS2Y=/0x0:1920x1080/1366x768/2025/06/23/1750639190090.jpg":imageUrl} className="card-img-top" alt="..."/>
            <div className="card-body">
            <h5 className="card-title"> {title}...</h5>
            <p className="card-text">{description}...</p>
            <p className='card-text'><small className='text-muted'>By <b>{!author? "unknown":author}</b> on <b>{new Date(date).toGMTString()}</b></small></p>
            <a href={newsUrl} target="_blank" rel="noopener noreferrer" className="btn btn-sm btn-dark">Know More</a>
          </div>
        </div>
      </div>
    )
  
}


