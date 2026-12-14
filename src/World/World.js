import * as THREE from "three";
import App from "../App/App";

export default class World {
  constructor() {
    this.app = new App();
    this.scene = this.app.scene;

    this.resources = this.app.resources;

    this.resources.on("ready", () => {
      
    });
  }
}
