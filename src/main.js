import { createApp } from 'vue'
import App from './App.vue'
import ToastPlugin, { useToast } from "vue-toast-notification";
import './style.css'
import "font-awesome/css/font-awesome.min.css";
import "vue-toast-notification/dist/theme-sugar.css";


const app = createApp(App);
app.use(ToastPlugin);
const $toast = useToast();

window.$toast = {
  success: (msg) => $toast.success(msg, { position: "top-right" }),
  error: (msg) => $toast.error(msg, { position: "top-right" }),
  info: (msg) => $toast.info(msg, { position: "top-right" }),
};

app.mount("#app");
