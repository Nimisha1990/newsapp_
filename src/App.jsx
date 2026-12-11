import React, { Component } from "react";
import "./App.css";
import Navbar from "./components/Navbar";
import News from "./components/News";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import LoadingBar from "react-top-loading-bar";

export default class App extends Component {
  pageSize = 15;
  apiKey = import.meta.env.VITE_NEWS_API_KEY; // Access the API key from environment variables
  state = {
    progress: 0
  };

  setProgress = (progress) => {
    this.setState({ progress });
  };
  render() {
    return (
      <div className="App">
        <Router>
          <Navbar />
          <LoadingBar color="#f11946" progress={this.state.progress} />
          
          <Routes>
            <Route
              exact
              path="/home"
              element={
                <News setProgress={this.setProgress} key="business" pageSize={this.pageSize} country="us" />
              }
            />

            <Route
              exact
              path="/business"
              element={
                <News setProgress={this.setProgress}
                  key="business"
                  pageSize={this.pageSize}
                  country="us"
                  category="business" 
                  apiKey={this.apiKey}
                />
              }
            />

            <Route
              exact
              path="/entertainment"
              element={
                <News setProgress={this.setProgress}
                  key="entertainment"
                  pageSize={this.pageSize}
                  country="us"
                  category="entertainment"
                  apiKey={this.apiKey}
                />
              }
            />
            <Route
              exact
              path="/general"
              element={
                <News setProgress={this.setProgress}
                  key="general"
                  pageSize={this.pageSize}
                  country="us"
                  category="general"
                  apiKey={this.apiKey}
                />
              }
            />

            <Route
              exact
              path="/health"
              element={
                <News setProgress={this.setProgress}
                  key="health"
                  pageSize={this.pageSize}
                  country="us"
                  category="health"
                  apiKey={this.apiKey}
                />
              }
            />
            <Route
              exact
              path="/science"
              element={
                <News setProgress={this.setProgress}
                  key="science"
                  pageSize={this.pageSize}
                  country="us"
                  category="science"
                  apiKey={this.apiKey}
                />
              }
            />

            <Route
              exact
              path="/sports"
              element={
                <News setProgress={this.setProgress}
                  key="sports"
                  pageSize={this.pageSize}
                  country="us"
                  category="sports"
                  apiKey={this.apiKey}
                />
              }
            />
            <Route
              exact
              path="/technology"
              element={
                <News setProgress={this.setProgress}
                  key="technology"
                  pageSize={this.pageSize}
                  country="us"
                  category="technology"
                  apiKey={this.apiKey}
                />
              }
            />
          </Routes>
        </Router>
       
      </div>
    );
  }
}
