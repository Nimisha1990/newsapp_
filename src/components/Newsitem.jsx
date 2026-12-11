import React, { Component } from 'react'

export class Newsitem extends Component {
  constructor() {
    super();
  }
  render() {
    let {title, description, imageUrl, newsUrl, author, date, source} = this.props;
    return (
      <div className='my-3'>
<div className="card">

<img
  src={imageUrl}
  onError={(e) => {
    e.currentTarget.onerror = null;
    e.currentTarget.src =
      "https://placehold.co/400x250?text=Image+Unavailable";
  }}
  className="card-img-top"
  alt={title || "News article"}
/>
  <div className="card-body">
    <span className="badge bg-secondary ms-2">
  {source}
</span>
    <h5 className="card-title">{title}...</h5>
    <p className="card-text">{description}...</p>
    <a href={newsUrl} className="btn btn-sm btn-dark" target="_blank" rel="noopener noreferrer">Read More</a>
    <a href ="#" className="btn btn-sm btn-dark disabled" tabIndex="-1" aria-disabled="true">By {author ? author : "Unknown"} on {new Date(date).toGMTString()}</a>
  </div>
</div>      </div>
    )
  }
}

export default Newsitem
