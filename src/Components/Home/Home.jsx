import React from "react";

const Home = () => {
  return (
    <div>
      <h1 className="text-xl font-bold text-center py-10">
        React Router Explore
      </h1>
      <p>
        React Router is a powerful library for handling routing in React
        applications. By default, React is a single-page application (SPA),
        which means it doesn’t reload the entire page when navigating between
        sections. Instead, React Router allows you to simulate multi-page
        navigation by mapping different URL paths to specific components. This
        makes the user experience smoother and faster. With React Router, you
        can define routes using functions like createBrowserRouter or components
        like Route. Each route corresponds to a path (such as /, /about, or
        /users) and renders a specific component when the user visits that path.
        It also supports nested routes, which makes it easy to build layouts
        with child components rendered inside parent components. React Router
        provides useful hooks such as useNavigate (for programmatic navigation),
        useParams (to read URL parameters), and useLoaderData (to fetch and use
        data from loaders). It also supports advanced features like data
        loaders, actions, and deferred data loading with Suspense in the latest
        versions. Overall, React Router helps developers create structured,
        scalable, and user-friendly navigation systems in React projects without
        relying on traditional full-page reloads. It has become an essential
        tool for modern React development.
      </p>
    </div>
  );
};

export default Home;
