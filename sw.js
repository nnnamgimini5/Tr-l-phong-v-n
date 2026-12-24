/* App đã chuyển sang dao-pro-apps/xd34/: gỡ bộ nhớ đệm cũ của app này */
self.addEventListener('install',function(){self.skipWaiting()});
self.addEventListener('activate',function(e){e.waitUntil(self.registration.unregister().then(function(){return self.clients.matchAll({type:'window'})}).then(function(c){c.forEach(function(w){w.navigate(w.url)})}))});
