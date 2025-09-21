import { Express } from "express";

export const createCatalogRoutes = (app: Express) => {
  app.get("/", (req, resp) => {
    // resp.send('Hello, SportsStore Route (from "src/routes/catalog.ts"  createCatalogRoutes())');

    // [26 Using a template engine]
    resp.render("index");
  });

  // [27++ Creating errors ]
  app.get("/err", (req, resp) => {
    throw new Error('Something bad happened. ("/err")');
  });

  app.get("/asyncerr", async (req, resp) => {
    throw new Error('Something bad happened asynchronously. ("/err")');
  });
};

/*
http://localhost:5000/nosuchfile
http://localhost:5000/err
http://localhost:5000/asyncerr
*/
