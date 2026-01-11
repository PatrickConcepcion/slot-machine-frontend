import { createApp } from 'vue'
import './index.css'
import App from './App.vue'

import { library } from '@fortawesome/fontawesome-svg-core'
import { FontAwesomeIcon } from '@fortawesome/vue-fontawesome'
import {
  faGem,
  faStar,
  faHeart,
  faBell,
  faCrown,
  faFire,
  faBolt,
  faTrophy,
  faDiamond,
  faCoins,
  faClover,
  faDollarSign,
  faCircle
} from '@fortawesome/free-solid-svg-icons'

library.add(
  faGem,
  faStar,
  faHeart,
  faBell,
  faCrown,
  faFire,
  faBolt,
  faTrophy,
  faDiamond,
  faCoins,
  faClover,
  faDollarSign,
  faCircle
)

const app = createApp(App)
app.component('font-awesome-icon', FontAwesomeIcon)
app.mount('#app')
