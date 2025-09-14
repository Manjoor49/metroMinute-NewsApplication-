
import './App.css';
import React, { Component } from 'react'
import Navbar from './mycomponents/Navbar';
import News from './mycomponents/News';
import {
  BrowserRouter as Router,
  Routes,
  Route,
  // Link
} from "react-router-dom";
import LoadingBar from "react-top-loading-bar"; 

export default class App extends Component {
  pageSize = 6;
  country = 'us';
  
  apikey = process.env.REACT_APP_NEWS_API;
  state = {
    progress : 0
  }
  setProgress= (progress) =>{
    this.setState({progress:progress})
  }
  render() {
    return (
      <div>
       
        <Router>
          <Navbar/>
            <LoadingBar
        color="#f11946"
        progress={this.state.progress}
      />  
            <Routes>
            <Route path="/" element={<News setProgress = {this.setProgress} apikey = {this.apikey}  key="general" pageSize={this.pageSize} country={this.country} category="general" />} />
            <Route path="/general" element={<News setProgress = {this.setProgress} apikey = {this.apikey} key="general" pageSize={this.pageSize} country={this.country} category="general" />} />
            <Route path="/sports" element={<News setProgress = {this.setProgress} apikey = {this.apikey} key="sports" pageSize={this.pageSize} country={this.country} category="sports" />} />
            <Route path="/science" element={<News setProgress = {this.setProgress} apikey = {this.apikey} key="science" pageSize={this.pageSize} country={this.country} category="science" />} />
            <Route path="/technology" element={<News setProgress = {this.setProgress} apikey = {this.apikey} key="Technology" pageSize={this.pageSize} country={this.country} category="Technology" />} />
            <Route path="/politics" element={<News setProgress = {this.setProgress} apikey = {this.apikey} key="politics" pageSize={this.pageSize} country={this.country} category="politics" />} />
            <Route path="/health" element={<News setProgress = {this.setProgress} apikey = {this.apikey} key="health" pageSize={this.pageSize} country={this.country} category="health" />} />
            <Route path="/entertainment" element={<News setProgress = {this.setProgress} apikey = {this.apikey} key="entertainment" pageSize={this.pageSize} country={this.country} category="entertainment" />} />
            
          </Routes>


          {/* <News setProgress = {this.setProgress}  limit={5} country={this.country} category="science"/> */}
        </Router>
        
        
      </div>
    )
  }
}
