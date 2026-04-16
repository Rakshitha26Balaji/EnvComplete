import jwt from "jsonwebtoken";
import {config} from "../config/auth.config.js";
import  db from "../models/index.js";
const User = db.user;
const verifyToken = (req, res, next) => {
 
  let token = req.headers['x-access-token'];
  
  //console.log("req.headers in verify token",req.headers);
  //console.log("req.headers in verify token",req);

 //console.log("req.headers in verify token",req.headers['x-access-token']);

  // if (token.length < 10) {
  //   return res.status(403).send({
  //     message: "No token provided 343345!"
  //   });
  // }
  jwt.verify(token, config.secret, (err, decoded) => {

    //console.log("req.headers in verify token",req.headers,decoded.id)

    if (err) {

      //console.log("Data in Verify Token from call",err,token,config.secret)
      return res.status(401).send({
        message: "Unauthorized!"
      });
    }
    req.userId = decoded.id;
    // console.log("Data in Verify Token from call success",err,token,config.secret)
    next();
  });
};



















const isAdmin = (req, res, next) => {
  User.findByPk(req.userId).then(user => {
    user.getRoles().then(roles => {
      for (let i = 0; i < roles.length; i++) {
        if (roles[i].name === "admin") {
          next();
          return;
        }
      }
      res.status(403).send({
        message: "Require Admin Role!"
      });
      return;
    });
  });
};













const isModerator = (req, res, next) => {
  User.findByPk(req.userId).then(user => {
    user.getRoles().then(roles => {
      for (let i = 0; i < roles.length; i++) {
        if (roles[i].name === "moderator") {
          next();
          return;
        }
      }
      res.status(403).send({
        message: "Require Moderator Role!"
      });
    });
  });
};












const isModeratorOrAdmin = (req, res, next) => {
  User.findByPk(req.userId).then(user => {
    user.getRoles().then(roles => {
      for (let i = 0; i < roles.length; i++) {
        if (roles[i].name === "moderator") {
          next();
          return;
        }
        if (roles[i].name === "admin") {
          next();
          return;
        }
      }
      res.status(403).send({
        message: "Require Moderator or Admin Role!"
      });
    });
  });
};






const authJwt = {
  verifyToken: verifyToken,
  isAdmin: isAdmin,
  isModerator: isModerator,
  isModeratorOrAdmin: isModeratorOrAdmin
};
export default authJwt;
