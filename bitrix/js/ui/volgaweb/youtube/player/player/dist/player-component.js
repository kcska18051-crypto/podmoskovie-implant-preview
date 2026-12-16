(function (window) {
    "use strict";

    /**
     * Module name
     * Some Component Vue component
     *
     * @package bitrix
     * @subpackage moduleName
     * @copyright 2001-2019 Bitrix
     */

    const BX = window.BX;


    const sizes = ['maxresdefault', 'hqdefault', 'mqdefault', 'sddefault', 'default'];

    BX.Vue.component('bx-yt-lazy',
        {
            /**
             * @emits 'onVolgaWebYoutubePlayerPlayed' {text: string} (global)
             * @listens 'onVolgaWebYoutubePlayerPlayed` {text: string} (global)
             */

            props:
                {
                    videoId: {type: String},
                    thumbnail: {
                        type: String,
                        default: 'maxresdefault',
                    },
                    thumbnailwebp:{
                        default: false,
                    },
                    embedClass:{
                        default: 'embed-responsive-16by9'
                    }
                },

            data() {
                return {
                    usedImage: 'default',
                    loaded: false,
                    webpSupported: false,
                    webpAvailable: false,

                    frameLoad: false,
                    frameLoaded: false,
                }
            },

            created() {
                BX.Vue.event.$on('onVolgaWebYoutubePlayerPlayed', this.onPlayed);

                if(Boolean(this.thumbnailwebp)){
                    this.webpAvailable = true;
                }

                if (sizes.includes(this.thumbnail)) {
                    this.usedImage = this.thumbnail;
                } else {
                    this.getAvailableImage().then(() => {
                        this.supportWebp().then(() => {
                                this.getAvailableWebp().then((val) => {
                                    console.log(val);
                                    this.webpAvailable = true;
                                })
                            }
                        ).catch((err) => {
                        });
                    });
                }
            },
            beforeDestroy()
            {
                BX.Vue.event.$off('onVolgaWebYoutubePlayerPlayed', this.onPlayed);
            },

            methods:
                {
                    onPlayed(event){
                        if(event != this.videoId){
                            this.stop();
                        }
                    },
                    getAvailableImage() {
                        const _this = this;

                        function firstInSequence(values, asyncFn) {
                            return new Promise(function (resolve, reject) {
                                if (values.length === 0) {
                                    reject();
                                }
                                asyncFn(values[0]).then(function (val) {
                                    resolve(val);
                                }).catch(function () {
                                    if (values.length !== 0) {
                                        values.shift();
                                        firstInSequence(values, asyncFn).then(resolve).catch(reject);
                                    }
                                });
                            });
                        }

                        function yourAsyncFunction(val) {
                            return new Promise((resolve, reject) => {
                                _this.checkImage(val).then((el) => {
                                    resolve(val);
                                }).catch(err => {
                                    reject(val)
                                });
                            });
                        }

                        return new Promise((resolve, reject) => {
                            let seqSizes = sizes.slice(0);
                            firstInSequence(seqSizes, yourAsyncFunction).then(function (val) {
                                _this.usedImage = val;
                                resolve(val)
                            }).catch(function () {
                                reject();
                                console.log('All images rejected, set to default');
                            });
                        });
                    },
                    getAvailableWebp() {
                        return new Promise((resolve, reject) => {
                            this.checkImage(this.usedImage, false).then((el) => {
                                resolve(this.usedImage);
                            }).catch(err => {
                                reject(this.usedImage)
                            });
                        });
                    },
                    checkImage(size, webp = false) {
                        return new Promise((resolve, reject) => {
                            let img = new Image();
                            img.addEventListener('load', () => {
                                if (img.naturalHeight > 90) {
                                    resolve(img)
                                } else {
                                    reject(img);
                                }
                            });
                            img.addEventListener('error', () => {
                                reject(new Error(`Failed to load image's URL: ${url}`));
                            });
                            let vid = this.videoId;
                            if (webp) {
                                img.src = `https://i.ytimg.com/vi_webp/${vid}/${size}.webp`
                            } else {
                                img.src = `https://i.ytimg.com/vi/${vid}/${size}.jpg`;
                            }
                        });
                    },
                    run(e) {
                        e.preventDefault();
                        this.frameLoad = true;
                        BX.Vue.event.$emit('onVolgaWebYoutubePlayerPlayed',this.videoId);
                        this.loaded = true;
                    },
                    supportWebp() {
                        const _this = this;
                        return new Promise((resolve, reject) => {
                            const ls = localStorage.getItem('supportWebp');
                            if (ls) {
                                _this.webpSupported = Boolean(ls);
                                resolve(ls)
                            }
                            let webP = new Image();
                            webP.src = 'data:image/webp;base64,UklGRi4AAABXRUJQVlA4TCEAAAAvAUAAEB8wA' + 'iMwAgSSNtse/cXjxyCCmrYNWPwmHRH9jwMA';
                            webP.onload = webP.onerror = function () {
                                if (webP.height === 2) {
                                    localStorage.setItem('supportWebp', 1);
                                    _this.webpSupported = true;
                                    resolve(true);
                                } else {
                                    reject(false);
                                }
                            };
                        })
                    },

                    frameOnLoad() {
                        this.frameLoad = true;
                        this.frameLoaded = true;
                    },
                    stop() {
                        this.frameLoaded = false;
                        this.frameLoad = false;
                    },
                },
            template: `
        <div
            class="bx-vw-yt-player embed-responsive embed-responsive-16by9 bx-vw-yt-player--load"
            :class="[{'bx-vw-yt-player--iframe-loaded':frameLoad,'bx-vw-yt-player--iframe-load':frameLoad},embedClass]"
        >
        <a
            :href="'https://youtu.be/'+videoId"
            rel="nofollow"
            target="_blank"
            class="bx-vw-yt-player__link embed-responsive-item"
        >
          <picture class="bx-vw-yt-player__preview">
            <source v-if="webpAvailable === true"
                    :srcset="'https://i.ytimg.com/vi/'+videoId+'/'+usedImage+'.jpg'" type="image/jpg">
            <img class="bx-vw-yt-player__img" loading="lazy" :src="'https://i.ytimg.com/vi/'+videoId+'/'+usedImage+'.jpg'">
          </picture>
        </a>
        <button
            type="button"
            class="bx-vw-yt-player__btn"
            @click="run"
        >
          <slot name="btn">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 60 60"
              width="60"
              height="60"
          >
            <circle
                class="bx-vw-yt-player__btn-bg"
                cx="30"
                cy="30"
                r="25"
            >
              <animateTransform
                  attributeName="transform"
                  type="rotate"
                  repeatCount="indefinite"
                  dur="1s"
                  values="0 30 30;360 30 30"
                  keyTimes="0;1"
              />
            </circle>
            <path
                class="bx-vw-yt-player__btn-play"
                d="M42.97 29.73L20.66 42.62V16.85z"
                fill="#fff"
                fill-rule="evenodd"
            />
          </svg>
          </slot>
        </button>
        <iframe
            v-if="frameLoad"
            width="100%"
            height="100%"
            :src="'https://www.youtube.com/embed/'+videoId+'?rel=0&showinfo=0&autoplay=1&modestbranding=1'"
            frameborder="0"
            allow="accelerometer; autoplay; encrypted-media; gyroscope; picture-in-picture"
            allowfullscreen
            @load="frameOnLoad"
        />
        </div>
      `
        });

})(window);