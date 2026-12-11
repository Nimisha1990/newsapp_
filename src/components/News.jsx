
import React, { PureComponent } from "react";
import Newsitem from "./Newsitem";
import Spinner from "./Spinner";
import InfiniteScroll from "react-infinite-scroll-component";
import PropTypes from "prop-types";

export default class News extends PureComponent {
  static defaultProps = {
    country: "us",
    category: "general",
    pageSize: 5,
  };

  static propTypes = {
    country: PropTypes.string,
    category: PropTypes.string,
    pageSize: PropTypes.number,
    apiKey: PropTypes.string,
  };

  constructor(props) {
    super(props);

    this.state = {
      articles: [],
      loading: true,          // Initial page loading
      fetchingMore: false,    // Loading next pages
      error: null,
      page: 1,
      totalResults: 0,
    };

    document.title = `${this.props.category.charAt(0).toUpperCase() + this.props.category.slice(1)} - NewsMonkey`;
  }

  // Fetch the initial news
 
  updateNews = async () => {
     this.props.setProgress(10); // Set progress to 0 at the start of the fetch
    const url = `https://newsapi.org/v2/top-headlines?country=${this.props.country}&category=${this.props.category}&apiKey=${this.props.apiKey}&pageSize=${this.props.pageSize}&page=1`;

    try {
      const response = await fetch(url);
      this.props.setProgress(30);
      const data = await response.json();

      if (data.status === "ok") {
        this.setState({
          articles: data.articles || [],
          totalResults: data.totalResults || 0,
          page: 1,
          loading: false,
          error: null,
        });
      } else {
        this.setState({
          loading: false,
          error: data.message || "Failed to fetch news.",
        });
      }
    } catch (error) {
      this.setState({
        loading: false,
        error: "Unable to fetch news. Please check your internet connection.",
      });
    }
    this.props.setProgress(100);
  };

  componentDidMount() {
    
    this.updateNews();
  }

  // Fetch the next page when the user scrolls down
  fetchMoreData = async () => {
    if (this.state.fetchingMore || this.state.loading) return;

    if (this.state.articles.length >= this.state.totalResults) return;

    const nextPage = this.state.page + 1;

    this.setState({ fetchingMore: true, error: null });

    const url = `https://newsapi.org/v2/top-headlines?country=${this.props.country}&category=${this.props.category}&apiKey=${this.props.apiKey}&pageSize=${this.props.pageSize}&page=${nextPage}`;

    try {
      const response = await fetch(url);
      const data = await response.json();

      if (data.status === "ok") {
        this.setState((prevState) => ({
          articles: [...prevState.articles, ...(data.articles || [])],
          page: nextPage,
          totalResults: data.totalResults || prevState.totalResults,
          fetchingMore: false,
        }));
      } else {
        this.setState({
          fetchingMore: false,
          error: data.message || "Failed to fetch more news.",
        });
      }
    } catch (error) {
      this.setState({
        fetchingMore: false,
        error: "Unable to load more news. Please check your internet connection.",
      });
    }
  };

  render() {
    const {
      articles,
      loading,
      fetchingMore,
      error,
      totalResults,
    } = this.state;

    const hasMore = articles.length < totalResults;

    return (
      <div className="container my-3">
        <h1>
          NewsMonkey - Latest News{" "}
          {this.props.category.charAt(0).toUpperCase() +
            this.props.category.slice(1)}{" "}
          Category
        </h1>

        {/* Initial loading spinner only */}
        {loading && articles.length === 0 && <Spinner />}

        {/* Error message */}
        {error && (
          <div className="alert alert-danger" role="alert">
            {error}
          </div>
        )}

        {/* Infinite scrolling */}
        {!loading && !error && (
          <InfiniteScroll
            dataLength={articles.length}
            next={this.fetchMoreData}
            hasMore={hasMore}
            loader={fetchingMore ? <Spinner /> : null}
            endMessage={
              articles.length > 0 ? (
                <p className="text-center my-3">
                  <b>You have reached the end of the news!</b>
                </p>
              ) : null
            }
          >
            <div className="row">
              {articles.map((element, index) => (
                <div
                  className="col-md-4 mb-3"
                  key={element.url || index}
                >
                  <Newsitem
                    title={element?.title?.slice(0, 57) || ""}
                    description={element?.description?.slice(0, 100) || ""}
                    imageUrl={
                      element?.urlToImage ||
                      "https://placehold.co/400x250?text=No+Image"
                    }
                    newsUrl={element?.url || "#"}
                    author={element?.author || "Unknown"}
                    source={element?.source?.name || "Unknown Source"}
                    date={
                      element?.publishedAt ||
                      new Date().toISOString()
                    }
                  />
                </div>
              ))}
            </div>
          </InfiniteScroll>
        )}

      </div>
    );
  }
}
