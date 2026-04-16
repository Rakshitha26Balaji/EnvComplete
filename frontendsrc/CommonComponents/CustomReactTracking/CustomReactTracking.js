import React, { Component, Fragment } from "react";
import ReactDOM from "react-dom";
import track, { useTracking } from "react-tracking";

// import "./styles.css";

// React hooks example
const HookButton = () => {
  const { trackEvent } = useTracking();

  return (
    <button onClick={() => trackEvent({ event: "hook-usage" })}>
      Hooks example
    </button>
  );
};

// typical class usage
// @track({ thing: "thing" })
class Thing extends Component {
  state = {
    numClicks: 1
  };

  // class members usage (with state)
  // @track((props, state) => ({ event: "click", count: state.numClicks }))
  handleClick = () => {
    this.setState({
      numClicks: this.state.numClicks + 1
    });
  };

  render() {
    return <button onClick={this.handleClick}>Click me!</button>;
  }
}

// ownProps usage
@track(({ name }) => ({ page: name }))
class Wrapper extends Component {
  render() {
    return (
      <Fragment>
        <p>
          Click, then check the console: <Thing />
        </p>
        <p>
          React Hooks usage example: <HookButton />
        </p>
      </Fragment>
    );
  }
}

const App= () => (
  <div className="App">
    <h2>
      <a href="https://github.com/nytimes/react-tracking">react-tracking</a>{" "}
      example
    </h2>
    <img
      width="70%"
      alt="react-tracking logo"
      src="https://cdn-images-1.medium.com/max/1600/1*DKS5pYfsAz-H45myvnWWVw.gif"
    />
    <Wrapper name="some-wrapper" />
  </div>
);

// functional component usage
export const CustomReactTracking = track(
  // app-level tracking data
  { app: "my-app" },

  // top-level options
  {
    // custom dispatch to console.log in addition to pushing to dataLayer[]
    dispatch: data => {
      // console.log(data);
      (window.dataLayer = window.dataLayer || []).push(data);
    }
  }
)(App);

// const rootElement = document.getElementById("root");
// ReactDOM.render(<TrackedApp />, rootElement);
