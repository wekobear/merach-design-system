import{a as e,n as t,r as n}from"./index-CHL2Vw-k.js";import{Bt as r,J as i,a,c as o,d as s,f as c,h as l,i as u,l as d,n as f,o as p,p as m,r as h,s as g,t as _,xt as v}from"./shared-JzbjYfKX.js";import{i as y,n as b,o as x,r as S}from"./App-CrskuCc9.js";import{n as C,t as w}from"./mediaSamples-BRjZct3w.js";var T={name:`user-round`,size:24,node:[[`circle`,{cx:`12`,cy:`8`,r:`5`,key:`1hypcn`}],[`path`,{d:`M20 21a8 8 0 0 0-16 0`,key:`rfgkzh`}]],aliases:[`user-2`]};T.node;var E=r(T),D=e(n(),1),O=t(),k=[{key:`category`,label:`分类`,title:`Full-Body Rowing`,image:`v3/rowing.png`,phone:183,desktop:272},{key:`scene`,label:`场景`,title:`Living Room Studio`,image:`v3/lake-rowing.jpg`,phone:320,desktop:466,description:`Furniture-grade wood and sleek matte steel crafted for modern interiors.`},{key:`discount`,label:`优惠`,title:`Minute Workouts`,image:`v3/group-firefighter.png`,phone:350,desktop:796},{key:`guide`,label:`指南`,title:`Find the Right Equipment`,image:`blog-3.png`,phone:344,desktop:345,description:`MERACH T12 Treadmill · Auto-Incline Cushioned Folding`}],A=[{author:`Liam Wilson`,id:`liam`,title:`MERACH T12 Treadmill`,subtitle:`Auto-Incline Cushioned Folding`,image:`cat-treadmills.png`},{author:`Sophia Harris`,id:`sophia`,title:`NovaRow 950 Water Rower`,subtitle:`Natural Water Resistance`,image:`cat-rowers.png`},{author:`Ethan Carter`,id:`ethan`,title:`NovaRow 950 Water Rower`,subtitle:`Natural Water Resistance`,image:`cat-rowers.png`}];function j({entry:e}){let t=y(),[n,r]=(0,D.useState)(`category`),[a,s]=(0,D.useState)(``),u=k.find(e=>e.key===n),f=({title:e,subtitle:t,image:n})=>(0,O.jsx)(l,{variant:`compact`,title:e,subtitle:t,detailText:`Learn More`,image:(0,O.jsx)(`img`,{src:_(n),alt:``}),onDetail:()=>s(`商品详情 · `+e)}),p=e=>(0,O.jsx)(g,{author:e.author,rating:5,src:_(`review-`+e.id+`-bg.png`),avatar:_(`review-`+e.id+`-avatar.png`),ariaLabel:`查看评价 · `+e.author,product:f(e),onOpen:()=>s(`查看评价 · `+e.author)},e.id);return(0,O.jsxs)(`div`,{className:`grid min-w-0 justify-items-center gap-4`,children:[e===`FeatureCard`&&(0,O.jsxs)(O.Fragment,{children:[(0,O.jsx)(i,{variant:`segmented`,ariaLabel:`图文卡类型`,items:k,value:n,onChange:e=>{r(e),s(``)}}),(0,O.jsx)(d,{variant:u.key,title:u.title,src:_(u.image),description:u.description,actionText:`Learn More`,style:{width:`100%`,maxWidth:t?u.phone:u.desktop},onClick:()=>s(u.label+` · `+u.title)})]}),e===`BenefitCard`&&(0,O.jsx)(o,{title:`Global Elite Membership`,style:{width:`100%`,maxWidth:t?358:278},description:`Become a member to earn EcoCredits and exclusive rewards every time you shop.`,icon:(0,O.jsx)(`img`,{src:_(t?`v3/6675006421f675be.svg`:`v3/b579eed215519844.svg`),alt:``}),onClick:()=>s(`会员权益 · Global Elite Membership`)}),e===`ProductCard`&&(0,O.jsx)(`div`,{className:`w-full`,style:{maxWidth:t?261:310},children:f(A[0])}),e===`ReviewCard`&&(0,O.jsx)(`div`,{className:`w-full`,style:{maxWidth:t?285:350},children:p(A[0])}),e===`CardRail`&&(0,O.jsx)(c,{layout:`review`,ariaLabel:`评价列表`,className:`w-full [--merach-v3-gutter:0px]`,style:{maxWidth:t?358:`100%`},onPageChange:e=>s(`评价列表 · 第 `+(e+1)+` 页`),children:A.map(p)}),(0,O.jsx)(`output`,{className:`text-sm text-[var(--muted)]`,children:a||(e===`CardRail`?`横向滚动或用 Tab 键浏览评价和商品。`:`点击卡片或按钮查看本地操作反馈。`)})]})}var M=[{key:`weights`,x:36,y:42,title:`自由力量训练`,description:`用哑铃练习划船，锻炼背部肌群。`},{key:`display`,x:70,y:36,title:`训练屏幕`,description:`跟随屏幕上的课程安排训练节奏。`},{key:`bench`,x:53,y:64,title:`训练凳`,description:`训练凳为单臂划船提供支撑。`}],N=[{key:`basic`,label:`Basic`,name:`力量`,price:299,image:_(`v3/system.png`),imageAlt:`居家哑铃训练`,items:[`哑铃`,`训练凳`]},{key:`essential`,label:`Essential`,name:`综合`,price:399,originalPrice:498,savings:`Save $99`,discount:`20% OFF`,image:_(`v3/corner-gym.png`),imageAlt:`居家骑行训练`,items:[`S26 Aura Bike`,`训练凳`,`地垫`]},{key:`plus`,label:`Plus`,name:`进阶`,price:499,originalPrice:599,savings:`Save $100`,image:_(`v3/home-gym.png`),imageAlt:`家庭综合训练架`,items:[`P16 Smith Rack`,`训练凳`,`地垫`]}];function P(){let[e,t]=(0,D.useState)(``),[n,r]=(0,D.useState)(0);return(0,O.jsxs)(O.Fragment,{children:[(0,O.jsx)(p,{title:`Corner Gym Bundle`,options:N,defaultValue:`essential`,detailText:`查看详情`,addText:`模拟加购`,onChange:()=>t(``),onDetail:e=>t(`${e.label} · $${e.price} · ${e.items?.join(`、`)}`),onAdd:e=>{r(n+1),t(`已选择 ${e.label}，模拟购物袋共 ${n+1} 件。`)}}),(0,O.jsxs)(`p`,{role:`status`,children:[e||`切换套餐可查看图片、价格和清单变化。`,` 仅用示例数据，不会下单。`]})]})}function F({entry:e}){let t=y();return(0,O.jsx)(`div`,{className:`mv3-commerce-example`,children:e===`BundlePicker`?(0,O.jsx)(P,{}):(0,O.jsxs)(O.Fragment,{children:[(0,O.jsx)(a,{src:_(`v3/system.png`),alt:`家庭训练空间中的哑铃、屏幕和训练凳`,points:t?M.slice(-1):M,defaultValue:`bench`},String(t)),(0,O.jsxs)(`p`,{children:[t?`手机仅显示训练凳热点。`:`点击热点切换说明。`,`再次点击或按 Esc 收起。`]})]})})}function I({entry:e}){let t=m(),n=`#`+(0,D.useId)(),[r,i]=(0,D.useState)(``),a=e=>()=>i(`已选择 ${e}，仅在本地演示。`),o=e=>({label:e,onSelect:a(e)}),s=e===`StoreHeader`;return(0,O.jsxs)(`div`,{className:`mv3-shell-example`,onClick:e=>{e.target instanceof Element&&e.target.closest(`a`)?.hash===n&&(e.preventDefault(),a(e.target.closest(`.mv3-announcement`)?`Sale`:`MERACH`)())},children:[s?(0,O.jsx)(u,{homeHref:n,logo:(0,O.jsx)(`img`,{alt:`MERACH`,src:_(t?`v3/fa70f49afa76af6d.svg`:`v3/e7f9751716704fc2.svg`)}),announcement:`MERACH Spring Forward Sale!`,announcementHref:n,items:[`Sale`,`Shop`,`Support`].map(o),searchItems:[o(`Rowing Machine`),o(`Exercise Bike`)],account:{label:`Account`,icon:(0,O.jsx)(E,{}),onClick:a(`Account`)},bag:{label:`Shopping bag`,icon:(0,O.jsx)(x,{}),count:1,onClick:a(`Shopping bag`)}}):(0,O.jsx)(h,{support:{title:`Support`,items:[o(`FAQ`),o(`Contact us`)]},company:{title:`Company`,items:[o(`About us`),o(`Merach App`)]},newsletterTitle:`Subscribe`,newsletter:(0,O.jsx)(f,{description:`本地演示，不会发送或保存邮箱。`,onChange:()=>i(``),onSubscribe:()=>i(`邮箱格式校验通过，未提交订阅。`)}),downloads:{title:`Get the Merach App`,items:[{...o(`App Store`),icon:(0,O.jsx)(`img`,{src:_(`v3/app-store.png`),alt:``})},{...o(`Google Play`),icon:(0,O.jsx)(`img`,{src:_(`v3/google-play.png`),alt:``})}]},legal:`© 2026 MERACH`}),(0,O.jsx)(`p`,{role:`status`,className:`mv3-doc-note`,children:r||(s?`可试着搜索 Bike，或点击导航与购物袋查看反馈。`:`点击页脚链接或下载按钮可查看本地反馈。`)})]})}var L=JSON.parse(`{
  "schemaVersion": 1,
  "importPath": "@/components/merach-ui",
  "stylesheet": "src/index.css",
  "propConventions": {
    "default": "null means the component has no explicit fixed default. See defaultExpression for context-dependent fallback behavior.",
    "nativeAttributes": "React attribute type inherited by the public props interface. Native props beyond those listed under props are available through that type.",
    "example": "Import example.imports as values and optional example.typeImports as types from importPath. Import optional example.reactImports from react. In a React function component, apply setup before returning tsx.",
    "types": "Public supporting types are under types; component props interfaces are documented on their corresponding component entries.",
    "variantProps": "When variantProps specifies a supporting type for a non-default variant, use that type instead of the default prop table."
  },
  "constraints": {
    "radiusPx": {
      "buttonInputTag": 4,
      "cardAlert": 6,
      "dialog": 16,
      "pillInputTagButtonToast": 200,
      "mobileDefaultButton": 6,
      "subscribe": 8,
      "defaultButton": 6,
      "compactControl": 4
    },
    "colors": {
      "starRiverBlue": "#14C3FF",
      "maxAccentPercentage": 6,
      "lightBrandText": "#0077A8",
      "lightSecondaryText": "#5F646A",
      "promoText": "#B93812",
      "successText": "#066A50",
      "dangerFill": "#D32F2F"
    },
    "textContrast": {
      "normalAA": 4.5,
      "normalAAA": 7,
      "largeAA": 3,
      "largeAAA": 4.5,
      "pairs": [
        {
          "foreground": "#000000",
          "background": "#14C3FF",
          "ratio": 10.28,
          "level": "AAA"
        },
        {
          "foreground": "#FFFFFF",
          "background": "#D32F2F",
          "ratio": 4.98,
          "level": "AA"
        },
        {
          "foreground": "#0077A8",
          "background": "#FFFFFF",
          "ratio": 5,
          "level": "AA"
        },
        {
          "foreground": "#5F646A",
          "background": "#FFFFFF",
          "ratio": 5.97,
          "level": "AA"
        }
      ]
    },
    "homepageV3": {
      "source": "wekobear/merach-pages@cd770b7/homepage/v3.html",
      "preview": "?doc=page-homepage",
      "spec": "docs/homepage-v3.md",
      "viewportPx": {
        "phone": 390,
        "desktop": 1920,
        "phoneMax": 767
      },
      "contentPx": {
        "phone": 358,
        "desktop": 1440
      },
      "spacingStepPx": 4,
      "radiusStepPx": 2,
      "integerLengths": [
        "font-size",
        "line-height",
        "fixed dimensions"
      ],
      "radiusPx": {
        "segment": 4,
        "sceneButton": 4,
        "appButton": 4,
        "compact": 4,
        "category": 4,
        "hero": 6,
        "brand": 6,
        "bundle": 6,
        "benefit": 6,
        "discount": 6,
        "promo": 6,
        "subscribe": 8,
        "dialog": 16,
        "scene": [
          4,
          6
        ],
        "review": [
          8,
          6
        ],
        "discountBadge": 4,
        "dialogAction": 6,
        "storeSearch": 4,
        "bagQuantity": 4,
        "bagBadge": 20
      },
      "tokens": [
        "--merach-v3-gutter",
        "--merach-v3-step",
        "--merach-v3-section",
        "--merach-v3-block",
        "--merach-v3-gap",
        "--merach-v3-font",
        "--merach-v3-title",
        "--merach-v3-body",
        "--merach-primary",
        "--merach-v3-focus",
        "--merach-v3-ice",
        "--merach-v3-option",
        "--merach-v3-hover",
        "--merach-v3-radius-sm",
        "--merach-v3-radius-md",
        "--merach-v3-radius-lg",
        "--merach-v3-ink",
        "--merach-v3-heading",
        "--merach-v3-track",
        "--merach-v3-track-scene",
        "--merach-v3-dot",
        "--merach-button-height",
        "--merach-button-radius",
        "--merach-button-radius-cta",
        "--merach-button-radius-subscribe",
        "--merach-button-height-phone",
        "--merach-button-height-hero",
        "--merach-button-height-bundle",
        "--merach-button-height-bundle-secondary",
        "--merach-button-height-brand",
        "--merach-button-height-scene",
        "--merach-button-height-app",
        "--merach-button-height-subscribe",
        "--merach-button-width-subscribe",
        "--merach-input-height-subscribe",
        "--merach-input-padding-subscribe",
        "--merach-input-radius-subscribe",
        "--merach-arrow-radius",
        "--merach-arrow-size",
        "--merach-arrow-icon",
        "--merach-v3-h1",
        "--merach-v3-h1-line",
        "--merach-v3-h1-weight",
        "--merach-v3-title-line",
        "--merach-v3-price-size",
        "--merach-v3-strike-size",
        "--merach-v3-discount-size",
        "--merach-v3-hit",
        "--merach-v3-unit",
        "--merach-v3-lead",
        "--merach-button-padding",
        "--merach-button-line",
        "--merach-radius-control",
        "--merach-radius-btn",
        "--merach-button-height-dialog",
        "--merach-v3-dialog-copy",
        "--merach-v3-dialog-border",
        "--merach-v3-toast-shadow",
        "--merach-badge-bag-size",
        "--merach-badge-bag-radius",
        "--merach-search-placeholder",
        "--merach-search-border",
        "--merach-button-nav-icon"
      ],
      "interaction": "A default md Button responds to the viewport without a preset. Use preset for the specific CTA role. Keep a 44px touch area around the 38px mobile button. Segmented controls only change the cursor on hover. Use square feedback for paging arrows. Keep cards flat at rest and respect reduced motion.",
      "buttonMetricsPx": {
        "defaultMd": {
          "phone": {
            "height": 38,
            "radius": 6
          },
          "desktop": {
            "height": 44,
            "radius": 6
          }
        },
        "hero": {
          "phone": {
            "height": 38,
            "radius": 6
          },
          "desktop": {
            "height": 46,
            "radius": 6
          }
        },
        "bundle": {
          "phone": {
            "height": 38,
            "radius": 6
          },
          "desktop": {
            "height": 56,
            "radius": 6
          }
        },
        "bundleWhite": {
          "phone": {
            "height": 40,
            "radius": 6
          },
          "desktop": {
            "height": 56,
            "radius": 6
          }
        },
        "brand": {
          "phone": {
            "height": 38,
            "radius": 6
          },
          "desktop": {
            "height": 48,
            "radius": 6
          }
        },
        "scene": {
          "phone": {
            "height": 48,
            "radius": 4
          },
          "desktop": {
            "height": 47,
            "radius": 4
          }
        },
        "app": {
          "phone": {
            "height": 48,
            "radius": 4
          },
          "desktop": {
            "height": 56,
            "radius": 4
          }
        },
        "subscribe": {
          "phone": {
            "height": 42,
            "radius": 8
          },
          "desktop": {
            "height": 60,
            "radius": 8
          }
        },
        "dialog": {
          "phone": {
            "height": 46,
            "radius": 6
          },
          "desktop": {
            "height": 46,
            "radius": 6
          }
        },
        "nav": {
          "phone": {
            "height": 44,
            "radius": 0
          },
          "desktop": {
            "height": 44,
            "radius": 0
          }
        }
      },
      "rhythmPx": {
        "phone": {
          "gutter": 16,
          "section": 100,
          "block": 32,
          "gap": 12
        },
        "desktop": {
          "gutter": 240,
          "section": 160,
          "block": 96,
          "gap": 20
        }
      },
      "typographyPx": {
        "phone": {
          "h1": [
            32,
            36
          ],
          "h2": [
            32,
            32
          ]
        },
        "desktop": {
          "h1": [
            56,
            68
          ],
          "h2": [
            48,
            58
          ]
        }
      },
      "controlsReport": "docs/homepage-v3/primitives.json"
    }
  },
  "types": {
    "MerachSize": {
      "values": [
        "sm",
        "md",
        "lg"
      ]
    },
    "MerachIntent": {
      "values": [
        "default",
        "brand",
        "success",
        "warning",
        "danger",
        "info"
      ]
    },
    "MerachCommonProps": {
      "props": {
        "className": {
          "type": "string",
          "required": false,
          "default": null,
          "description": "Extra classes for the component's styled element."
        },
        "style": {
          "type": "CSSProperties",
          "required": false,
          "default": null,
          "description": "Inline styles for the same element."
        }
      }
    },
    "ControllableOptions": {
      "typeParameters": "T",
      "props": {
        "value": {
          "type": "T | undefined",
          "required": false,
          "default": null,
          "description": "Controlled value. When provided the component is fully controlled."
        },
        "defaultValue": {
          "type": "T | undefined",
          "required": false,
          "default": null,
          "description": "Initial value for the uncontrolled mode."
        },
        "finalValue": {
          "type": "T",
          "required": false,
          "default": null,
          "description": "Fallback when neither value nor defaultValue is provided."
        },
        "onChange": {
          "type": "(value: T) => void",
          "required": false,
          "default": null,
          "description": "Fired on every committed change (controlled or not)."
        }
      }
    },
    "MerachImageFit": {
      "values": [
        "cover",
        "contain",
        "fill",
        "none"
      ]
    },
    "MerachImageRadius": {
      "values": [
        "none",
        "sm",
        "md",
        "full"
      ]
    },
    "MerachButtonShape": {
      "values": [
        "default",
        "pill",
        "rounded"
      ]
    },
    "MerachButtonType": {
      "type": "NonNullable<ButtonHTMLAttributes<HTMLButtonElement>['type']>",
      "values": [
        "button",
        "submit",
        "reset"
      ]
    },
    "MerachButtonVariant": {
      "values": [
        "primary",
        "brand",
        "white",
        "outline-white",
        "secondary",
        "soft",
        "outline",
        "ghost",
        "danger"
      ]
    },
    "MerachLinkVariant": {
      "values": [
        "default",
        "brand",
        "quiet"
      ]
    },
    "MerachInputShape": {
      "values": [
        "default",
        "pill"
      ]
    },
    "MerachInputStatus": {
      "values": [
        "default",
        "error",
        "success"
      ]
    },
    "MerachSearchShape": {
      "values": [
        "pill",
        "default"
      ]
    },
    "MerachAutoCompleteOption": {
      "props": {
        "value": {
          "type": "string",
          "required": true,
          "default": null
        },
        "label": {
          "type": "string",
          "required": false,
          "default": null,
          "defaultExpression": "value"
        },
        "description": {
          "type": "string",
          "required": false,
          "default": null,
          "description": "Secondary line rendered under the label."
        },
        "disabled": {
          "type": "boolean",
          "required": false,
          "default": false
        }
      }
    },
    "MerachAutoCompleteShape": {
      "values": [
        "default",
        "pill"
      ]
    },
    "MerachAutoCompleteFilter": {
      "type": "(input: string, option: MerachAutoCompleteOption) => boolean"
    },
    "MerachUploadFile": {
      "props": {
        "uid": {
          "type": "string",
          "required": true,
          "default": null
        },
        "name": {
          "type": "string",
          "required": true,
          "default": null
        },
        "size": {
          "type": "number",
          "required": true,
          "default": null,
          "description": "Size in bytes."
        },
        "type": {
          "type": "string",
          "required": false,
          "default": null,
          "description": "MIME type."
        },
        "url": {
          "type": "string",
          "required": false,
          "default": null,
          "description": "Object URL (or custom URL) used for the thumbnail preview."
        },
        "status": {
          "type": "MerachUploadStatus",
          "required": true,
          "default": null
        },
        "percent": {
          "type": "number",
          "required": false,
          "default": null,
          "description": "0–100 while uploading."
        },
        "error": {
          "type": "string",
          "required": false,
          "default": null,
          "description": "Reason shown for the \`error\` status."
        }
      }
    },
    "MerachUploadStatus": {
      "values": [
        "uploading",
        "ready",
        "error"
      ]
    },
    "MerachUploadListType": {
      "values": [
        "list",
        "picture-card"
      ]
    },
    "MerachCheckboxGroupDirection": {
      "values": [
        "horizontal",
        "vertical"
      ]
    },
    "MerachRadioGroupDirection": {
      "values": [
        "horizontal",
        "vertical"
      ]
    },
    "MerachRadioVariant": {
      "values": [
        "dot",
        "pill",
        "bundle"
      ]
    },
    "MerachDropdownItem": {
      "props": {
        "key": {
          "type": "string",
          "required": true,
          "default": null,
          "description": "Unique identity passed to \`onSelect\`."
        },
        "label": {
          "type": "ReactNode",
          "required": true,
          "default": null
        },
        "icon": {
          "type": "ReactNode",
          "required": false,
          "default": null,
          "description": "Leading icon."
        },
        "shortcut": {
          "type": "string",
          "required": false,
          "default": null,
          "description": "Right-aligned keyboard shortcut hint."
        },
        "disabled": {
          "type": "boolean",
          "required": false,
          "default": false
        },
        "danger": {
          "type": "boolean",
          "required": false,
          "default": false,
          "description": "Destructive tone for actions such as delete or sign out."
        },
        "divider": {
          "type": "boolean",
          "required": false,
          "default": false,
          "description": "Draws a separator line above this item."
        }
      }
    },
    "MerachDropdownPlacement": {
      "values": [
        "bottom-start",
        "bottom-end",
        "top-start",
        "top-end"
      ]
    },
    "MerachDropdownTrigger": {
      "values": [
        "click",
        "hover"
      ]
    },
    "MerachSelectOption": {
      "props": {
        "value": {
          "type": "string",
          "required": true,
          "default": null
        },
        "label": {
          "type": "ReactNode",
          "required": true,
          "default": null
        },
        "description": {
          "type": "string",
          "required": false,
          "default": null,
          "description": "Secondary line rendered under the label."
        },
        "disabled": {
          "type": "boolean",
          "required": false,
          "default": false
        }
      }
    },
    "MerachSelectStatus": {
      "values": [
        "default",
        "error",
        "success"
      ]
    },
    "MerachCascaderOption": {
      "props": {
        "value": {
          "type": "string",
          "required": true,
          "default": null
        },
        "label": {
          "type": "string",
          "required": true,
          "default": null
        },
        "disabled": {
          "type": "boolean",
          "required": false,
          "default": false
        },
        "children": {
          "type": "MerachCascaderOption[]",
          "required": false,
          "default": null,
          "description": "Nested options; an option without children is a leaf."
        }
      }
    },
    "MerachTreeSelectNode": {
      "props": {
        "key": {
          "type": "string",
          "required": true,
          "default": null
        },
        "title": {
          "type": "ReactNode",
          "required": true,
          "default": null
        },
        "disabled": {
          "type": "boolean",
          "required": false,
          "default": false
        },
        "children": {
          "type": "MerachTreeSelectNode[]",
          "required": false,
          "default": null
        }
      }
    },
    "MerachSwitchSize": {
      "values": [
        "sm",
        "md"
      ]
    },
    "MerachRateSize": {
      "values": [
        "sm",
        "md",
        "lg"
      ]
    },
    "MerachAvatarShape": {
      "values": [
        "circle",
        "square"
      ]
    },
    "MerachBadgeIntent": {
      "type": "MerachIntent",
      "values": [
        "default",
        "brand",
        "success",
        "warning",
        "danger",
        "info"
      ]
    },
    "MerachTagShape": {
      "values": [
        "default",
        "pill"
      ]
    },
    "MerachTagSize": {
      "values": [
        "sm",
        "md"
      ]
    },
    "MerachTagVariant": {
      "values": [
        "solid",
        "soft",
        "outline"
      ]
    },
    "MerachPriceSize": {
      "values": [
        "sm",
        "md",
        "lg",
        "xl"
      ]
    },
    "MerachPriceTone": {
      "values": [
        "default",
        "brand",
        "promo"
      ]
    },
    "MerachTabItem": {
      "props": {
        "key": {
          "type": "string",
          "required": true,
          "default": null,
          "description": "Unique tab key."
        },
        "label": {
          "type": "React.ReactNode",
          "required": true,
          "default": null,
          "description": "Visible tab label."
        },
        "disabled": {
          "type": "boolean",
          "required": false,
          "default": null,
          "description": "Exclude the tab from selection and keyboard navigation."
        },
        "count": {
          "type": "number",
          "required": false,
          "default": null,
          "description": "Optional numeric suffix."
        },
        "content": {
          "type": "React.ReactNode",
          "required": false,
          "default": null,
          "description": "Content in the associated tab panel."
        }
      }
    },
    "MerachTabsVariant": {
      "values": [
        "line",
        "pill",
        "segmented"
      ]
    },
    "MerachBreadcrumbItem": {
      "props": {
        "label": {
          "type": "ReactNode",
          "required": true,
          "default": null,
          "description": "Visible breadcrumb text."
        },
        "href": {
          "type": "string",
          "required": false,
          "default": null,
          "description": "Link target for a non-final item."
        },
        "onClick": {
          "type": "() => void",
          "required": false,
          "default": null,
          "description": "Optional navigation handler for a non-final item."
        }
      }
    },
    "MerachStepItem": {
      "props": {
        "title": {
          "type": "string",
          "required": true,
          "default": null,
          "description": "Visible step name."
        },
        "description": {
          "type": "string",
          "required": false,
          "default": null,
          "description": "Optional supporting text."
        },
        "disabled": {
          "type": "boolean",
          "required": false,
          "default": null,
          "description": "Show this step as pending and disabled."
        }
      }
    },
    "MerachStepsDirection": {
      "values": [
        "horizontal",
        "vertical"
      ]
    },
    "MerachAnchorItem": {
      "props": {
        "key": {
          "type": "string",
          "required": true,
          "default": null
        },
        "href": {
          "type": "string",
          "required": false,
          "default": null,
          "description": "Target section id, e.g. \`#usage\`. Non-hash links navigate normally."
        },
        "title": {
          "type": "ReactNode",
          "required": true,
          "default": null
        },
        "children": {
          "type": "MerachAnchorItem[]",
          "required": false,
          "default": null
        }
      }
    },
    "MerachDrawerSide": {
      "values": [
        "right",
        "left",
        "bottom",
        "top"
      ]
    },
    "MerachDrawerTone": {
      "values": [
        "surface",
        "dark"
      ]
    },
    "MerachAlertIntent": {
      "type": "Extract<MerachIntent, 'info' | 'success' | 'warning' | 'danger'>",
      "values": [
        "info",
        "success",
        "warning",
        "danger"
      ]
    },
    "MerachToastIntent": {
      "type": "MerachAlertIntent",
      "values": [
        "info",
        "success",
        "warning",
        "danger"
      ]
    },
    "MerachMessageIntent": {
      "values": [
        "info",
        "success",
        "warning",
        "danger",
        "loading"
      ]
    },
    "MerachMessageItem": {
      "props": {
        "id": {
          "type": "string",
          "required": true,
          "default": null
        },
        "content": {
          "type": "ReactNode",
          "required": true,
          "default": null
        },
        "intent": {
          "type": "MerachMessageIntent",
          "required": false,
          "default": "info"
        },
        "duration": {
          "type": "number",
          "required": false,
          "default": 3000,
          "description": "Per-item auto-dismiss delay in milliseconds. Set to 0 to disable the timer."
        }
      }
    },
    "MerachNotificationIntent": {
      "values": [
        "info",
        "success",
        "warning",
        "danger"
      ]
    },
    "MerachNotificationPlacement": {
      "values": [
        "top-right",
        "top-left",
        "bottom-right",
        "bottom-left"
      ]
    },
    "MerachPopoverPlacement": {
      "values": [
        "top",
        "bottom",
        "left",
        "right"
      ]
    },
    "MerachPopoverTrigger": {
      "values": [
        "click",
        "hover"
      ]
    },
    "MerachPopconfirmPlacement": {
      "type": "MerachPopoverPlacement"
    },
    "MerachTooltipPlacement": {
      "values": [
        "top",
        "bottom",
        "left",
        "right"
      ]
    },
    "MerachResultStatus": {
      "values": [
        "success",
        "error",
        "warning",
        "info",
        "404"
      ]
    },
    "MerachEmptyStatus": {
      "values": [
        "default",
        "search",
        "network",
        "error"
      ]
    },
    "MerachMenuItem": {
      "props": {
        "key": {
          "type": "string",
          "required": true,
          "default": null,
          "description": "Unique key of the item."
        },
        "label": {
          "type": "ReactNode",
          "required": true,
          "default": null,
          "description": "Text or node shown inside the item."
        },
        "icon": {
          "type": "ReactNode",
          "required": false,
          "default": null,
          "description": "Leading icon."
        },
        "badge": {
          "type": "ReactNode",
          "required": false,
          "default": null,
          "description": "Small count or label on the trailing edge."
        },
        "disabled": {
          "type": "boolean",
          "required": false,
          "default": false
        },
        "children": {
          "type": "MerachMenuItem[]",
          "required": false,
          "default": null,
          "description": "Nested items. Vertical menus expand inline; horizontal menus open a floating panel."
        }
      }
    },
    "MerachMenuMode": {
      "values": [
        "vertical",
        "horizontal"
      ]
    },
    "MerachFormLayout": {
      "values": [
        "vertical",
        "horizontal"
      ]
    },
    "MerachFormRule": {
      "props": {
        "required": {
          "type": "boolean | string",
          "required": false,
          "default": null,
          "description": "\`true\` uses the default message; a string is used as the message."
        },
        "minLength": {
          "type": "number",
          "required": false,
          "default": null
        },
        "maxLength": {
          "type": "number",
          "required": false,
          "default": null
        },
        "pattern": {
          "type": "RegExp",
          "required": false,
          "default": null
        },
        "message": {
          "type": "string",
          "required": false,
          "default": null,
          "description": "Message used when a rule fails without its own text."
        },
        "validator": {
          "type": "( value: unknown, values: MerachFormValues, ) => boolean | string | null | undefined | Promise<boolean | string | null | undefined>",
          "required": false,
          "default": null,
          "description": "Custom check. Return \`true\`/\`undefined\`/\`null\` to pass, a string for the message, or \`false\` to use \`message\`."
        }
      }
    },
    "MerachFormField": {
      "props": {
        "id": {
          "type": "string",
          "required": true,
          "default": null
        },
        "name": {
          "type": "string | undefined",
          "required": true,
          "default": null
        },
        "value": {
          "type": "unknown",
          "required": true,
          "default": null
        },
        "onChange": {
          "type": "(value: unknown) => void",
          "required": true,
          "default": null
        },
        "onBlur": {
          "type": "() => void",
          "required": true,
          "default": null
        },
        "disabled": {
          "type": "boolean",
          "required": true,
          "default": null
        },
        "invalid": {
          "type": "boolean",
          "required": true,
          "default": null
        },
        "aria-invalid": {
          "type": "boolean | undefined",
          "required": true,
          "default": null
        },
        "aria-describedby": {
          "type": "string | undefined",
          "required": true,
          "default": null
        },
        "aria-required": {
          "type": "boolean | undefined",
          "required": true,
          "default": null
        }
      }
    },
    "MerachFormValues": {
      "type": "Record<string, unknown>"
    },
    "MerachFormErrors": {
      "type": "Record<string, string>"
    },
    "MerachTransferItem": {
      "props": {
        "key": {
          "type": "string",
          "required": true,
          "default": null
        },
        "label": {
          "type": "ReactNode",
          "required": true,
          "default": null
        },
        "description": {
          "type": "ReactNode",
          "required": false,
          "default": null
        },
        "disabled": {
          "type": "boolean",
          "required": false,
          "default": false
        }
      }
    },
    "MerachCardSurface": {
      "values": [
        "white",
        "warm",
        "neutral"
      ]
    },
    "MerachTableColumn": {
      "typeParameters": "T extends Record<string, unknown>",
      "props": {
        "key": {
          "type": "string",
          "required": true,
          "default": null,
          "description": "Unique column identity; also the data field used when \`dataIndex\` is omitted."
        },
        "title": {
          "type": "ReactNode",
          "required": true,
          "default": null
        },
        "dataIndex": {
          "type": "keyof T",
          "required": false,
          "default": null
        },
        "align": {
          "type": "MerachTableAlign",
          "required": false,
          "default": "left"
        },
        "width": {
          "type": "number | string",
          "required": false,
          "default": null
        },
        "sortable": {
          "type": "boolean",
          "required": false,
          "default": false,
          "description": "Enables header click-to-sort (asc → desc → unsorted)."
        },
        "render": {
          "type": "(value: unknown, record: T, index: number) => ReactNode",
          "required": false,
          "default": null,
          "description": "Custom cell renderer."
        }
      }
    },
    "MerachTableAlign": {
      "values": [
        "left",
        "center",
        "right"
      ]
    },
    "MerachTableSortOrder": {
      "values": [
        "asc",
        "desc"
      ]
    },
    "MerachListItem": {
      "props": {
        "key": {
          "type": "string",
          "required": true,
          "default": null
        },
        "title": {
          "type": "ReactNode",
          "required": true,
          "default": null
        },
        "description": {
          "type": "ReactNode",
          "required": false,
          "default": null
        },
        "avatar": {
          "type": "ReactNode",
          "required": false,
          "default": null,
          "description": "Leading media (usually an Avatar or icon)."
        },
        "meta": {
          "type": "ReactNode",
          "required": false,
          "default": null,
          "description": "Tertiary line (time, count, status)."
        },
        "extra": {
          "type": "ReactNode",
          "required": false,
          "default": null,
          "description": "Right-aligned action area."
        },
        "onClick": {
          "type": "() => void",
          "required": false,
          "default": null,
          "description": "Renders the row as a full-width button."
        }
      }
    },
    "MerachListSize": {
      "values": [
        "sm",
        "md"
      ]
    },
    "MerachDescriptionItem": {
      "props": {
        "key": {
          "type": "Key",
          "required": false,
          "default": null
        },
        "label": {
          "type": "ReactNode",
          "required": true,
          "default": null
        },
        "value": {
          "type": "ReactNode",
          "required": true,
          "default": null
        },
        "span": {
          "type": "number",
          "required": false,
          "default": 1,
          "description": "Columns the item occupies. Clamped to the column count."
        }
      }
    },
    "MerachDescriptionsColumns": {
      "values": [
        1,
        2,
        3
      ]
    },
    "MerachDescriptionsLayout": {
      "values": [
        "horizontal",
        "vertical"
      ]
    },
    "MerachDescriptionsSize": {
      "values": [
        "sm",
        "md"
      ]
    },
    "MerachCollapseItem": {
      "props": {
        "key": {
          "type": "string",
          "required": true,
          "default": null,
          "description": "Unique panel key."
        },
        "title": {
          "type": "React.ReactNode",
          "required": true,
          "default": null,
          "description": "Visible heading."
        },
        "content": {
          "type": "React.ReactNode",
          "required": true,
          "default": null,
          "description": "Body shown when expanded."
        },
        "disabled": {
          "type": "boolean",
          "required": false,
          "default": null,
          "description": "Disable the panel toggle."
        },
        "extra": {
          "type": "React.ReactNode",
          "required": false,
          "default": null,
          "description": "Optional accessory beside the header button."
        }
      }
    },
    "MerachCarouselItem": {
      "props": {
        "key": {
          "type": "Key",
          "required": true,
          "default": null
        },
        "content": {
          "type": "ReactNode",
          "required": true,
          "default": null
        },
        "caption": {
          "type": "ReactNode",
          "required": false,
          "default": null,
          "description": "Overlay caption at the bottom of the slide."
        }
      }
    },
    "MerachTimelineItem": {
      "props": {
        "key": {
          "type": "string | number",
          "required": false,
          "default": null,
          "description": "Stable identity for list rendering. Falls back to the array index."
        },
        "title": {
          "type": "ReactNode",
          "required": true,
          "default": null
        },
        "description": {
          "type": "ReactNode",
          "required": false,
          "default": null
        },
        "timestamp": {
          "type": "ReactNode",
          "required": false,
          "default": null,
          "description": "Time label; rendered with tabular-nums so columns of times stay aligned."
        },
        "tone": {
          "type": "MerachTimelineTone",
          "required": false,
          "default": "default"
        },
        "icon": {
          "type": "ReactNode",
          "required": false,
          "default": null,
          "description": "Custom glyph rendered inside a 24px node, replacing the tone dot."
        }
      }
    },
    "MerachTimelineTone": {
      "values": [
        "default",
        "brand",
        "success",
        "warning",
        "danger"
      ]
    },
    "MerachTimelineMode": {
      "values": [
        "left",
        "alternate"
      ]
    },
    "MerachTreeNode": {
      "props": {
        "key": {
          "type": "string",
          "required": true,
          "default": null
        },
        "title": {
          "type": "ReactNode",
          "required": true,
          "default": null
        },
        "icon": {
          "type": "ReactNode",
          "required": false,
          "default": null
        },
        "disabled": {
          "type": "boolean",
          "required": false,
          "default": false
        },
        "children": {
          "type": "MerachTreeNode[]",
          "required": false,
          "default": null
        }
      }
    },
    "MerachTreeCheckInfo": {
      "props": {
        "checked": {
          "type": "boolean",
          "required": true,
          "default": null
        },
        "node": {
          "type": "MerachTreeNode",
          "required": true,
          "default": null
        }
      }
    },
    "MerachCalendarEvent": {
      "props": {
        "date": {
          "type": "string",
          "required": true,
          "default": null,
          "description": "Day in \`YYYY-MM-DD\` format."
        },
        "title": {
          "type": "string",
          "required": true,
          "default": null
        },
        "tone": {
          "type": "MerachCalendarEventTone",
          "required": false,
          "default": "brand"
        }
      }
    },
    "MerachCalendarEventTone": {
      "values": [
        "brand",
        "success",
        "warning",
        "danger"
      ]
    },
    "MerachProductBadge": {
      "props": {
        "label": {
          "type": "string",
          "required": true,
          "default": null,
          "description": "Visible badge label."
        },
        "intent": {
          "type": "MerachProductBadgeIntent",
          "required": false,
          "default": "brand",
          "description": "Semantic color pairing for the solid badge."
        }
      }
    },
    "MerachProductBadgeIntent": {
      "type": "Extract<MerachIntent, 'brand' | 'success' | 'warning' | 'danger'>",
      "values": [
        "brand",
        "success",
        "warning",
        "danger"
      ]
    },
    "MerachProductMetric": {
      "props": {
        "label": {
          "type": "string",
          "required": true,
          "default": null,
          "description": "Metric name."
        },
        "value": {
          "type": "string",
          "required": true,
          "default": null,
          "description": "Short display value with an optional unit."
        },
        "percent": {
          "type": "number",
          "required": false,
          "default": null,
          "description": "Optional progress bar percentage, clamped to 0–100."
        },
        "color": {
          "type": "string",
          "required": false,
          "default": null,
          "defaultExpression": "MERACH.starRiver when percent is supplied",
          "description": "CSS fill color for the optional bar."
        }
      }
    },
    "MerachButtonPreset": {
      "values": [
        "hero",
        "bundle",
        "brand",
        "scene",
        "app",
        "subscribe",
        "dialog",
        "nav"
      ]
    },
    "MerachSegmentSize": {
      "values": [
        "category",
        "scene",
        "review"
      ]
    },
    "MerachRailLayout": {
      "values": [
        "category",
        "scene",
        "benefit",
        "review",
        "discount",
        "guide"
      ]
    },
    "MerachAwardItem": {
      "props": {
        "key": {
          "type": "string",
          "required": true,
          "default": null,
          "description": "Stable ID."
        },
        "icon": {
          "type": "ReactNode",
          "required": true,
          "default": null,
          "description": "Decorative non-interactive artwork."
        },
        "label": {
          "type": "string",
          "required": true,
          "default": null,
          "description": "Award name."
        }
      }
    },
    "MerachBannerSlide": {
      "props": {
        "key": {
          "type": "string",
          "required": true,
          "default": null,
          "description": "Stable ID."
        },
        "title": {
          "type": "string",
          "required": true,
          "default": null,
          "description": "Heading."
        },
        "src": {
          "type": "string",
          "required": true,
          "default": null,
          "description": "Image URL."
        },
        "alt": {
          "type": "string",
          "required": true,
          "default": null,
          "description": "Alternative text."
        },
        "description": {
          "type": "ReactNode",
          "required": false,
          "default": null,
          "description": "Supporting copy."
        },
        "crop": {
          "type": "'training' | 'cover'",
          "required": false,
          "default": "cover",
          "description": "Training artboard crop or cover."
        }
      }
    },
    "MerachFeatureCardVariant": {
      "values": [
        "category",
        "scene",
        "discount",
        "guide"
      ]
    },
    "MerachProductStripProps": {
      "props": {
        "variant": {
          "type": "'compact'",
          "required": true,
          "default": null,
          "description": "Use MerachProductStripProps for a single-action recommendation. Omit for the existing price card (MerachProductCardProps)."
        },
        "title": {
          "type": "string",
          "required": true,
          "default": null,
          "description": "Product name."
        },
        "subtitle": {
          "type": "string",
          "required": false,
          "default": null,
          "description": "Short product description."
        },
        "image": {
          "type": "ReactNode",
          "required": false,
          "default": null,
          "description": "Optional decorative thumbnail. Omit for a text-only strip."
        },
        "detailText": {
          "type": "string",
          "required": false,
          "default": "查看详情",
          "description": "Secondary action label."
        },
        "onDetail": {
          "type": "() => void",
          "required": true,
          "default": null,
          "description": "Required single action for this variant."
        },
        "className": {
          "type": "string",
          "required": false,
          "default": null,
          "description": "Extra classes for the component’s styled element."
        },
        "style": {
          "type": "CSSProperties",
          "required": false,
          "default": null,
          "description": "Inline styles for the same element."
        }
      }
    },
    "MerachHotspot": {
      "props": {
        "key": {
          "type": "string",
          "required": true,
          "default": null,
          "description": "Unique ID used for selection."
        },
        "x": {
          "type": "number",
          "required": true,
          "default": null,
          "description": "Horizontal pin centre in percent of the visible frame, clamped to 0–100."
        },
        "y": {
          "type": "number",
          "required": true,
          "default": null,
          "description": "Vertical pin centre in percent of the visible frame, clamped to 0–100."
        },
        "mobileX": {
          "type": "number",
          "required": false,
          "default": null,
          "defaultExpression": "x",
          "description": "Horizontal pin centre on phones, in percent."
        },
        "mobileY": {
          "type": "number",
          "required": false,
          "default": null,
          "defaultExpression": "y",
          "description": "Vertical pin centre on phones, in percent."
        },
        "panelX": {
          "type": "number",
          "required": false,
          "default": null,
          "description": "Optional desktop callout left edge in percent. Keep this clear of other pins."
        },
        "panelY": {
          "type": "number",
          "required": false,
          "default": null,
          "description": "Optional desktop callout top edge in percent. Otherwise the panel sits above or below the pin."
        },
        "title": {
          "type": "string",
          "required": true,
          "default": null,
          "description": "Pin accessible name and callout heading."
        },
        "metric": {
          "type": "string",
          "required": false,
          "default": null,
          "description": "Short readout above the heading."
        },
        "description": {
          "type": "ReactNode",
          "required": true,
          "default": null,
          "description": "Inline content describing the highlighted feature."
        },
        "image": {
          "type": "string",
          "required": false,
          "default": null,
          "description": "Optional detail image URL."
        },
        "imageAlt": {
          "type": "string",
          "required": false,
          "default": "",
          "description": "Detail image alternative text. Supply it for non-decorative images."
        }
      }
    },
    "MerachBundleFact": {
      "props": {
        "label": {
          "type": "string",
          "required": true,
          "default": null,
          "description": "Short specification label."
        },
        "value": {
          "type": "string",
          "required": true,
          "default": null,
          "description": "Specification value."
        }
      }
    },
    "MerachBundleOption": {
      "props": {
        "key": {
          "type": "string",
          "required": true,
          "default": null,
          "description": "Stable unique option ID used in the group and callbacks."
        },
        "label": {
          "type": "string",
          "required": true,
          "default": null,
          "description": "Tier label."
        },
        "name": {
          "type": "string",
          "required": true,
          "default": null,
          "description": "Short product group name."
        },
        "ariaLabel": {
          "type": "string",
          "required": false,
          "default": null,
          "description": "Accessible name override for options with similar visible labels."
        },
        "disabled": {
          "type": "boolean",
          "required": false,
          "default": false,
          "description": "Prevent selecting this option."
        },
        "price": {
          "type": "number",
          "required": true,
          "default": null,
          "description": "Current unit price, before display formatting."
        },
        "originalPrice": {
          "type": "number",
          "required": false,
          "default": null,
          "description": "Optional struck-through comparison price."
        },
        "savings": {
          "type": "string",
          "required": false,
          "default": null,
          "description": "Formatted savings label. The component does not infer promotions."
        },
        "discount": {
          "type": "string",
          "required": false,
          "default": null,
          "description": "Optional discount badge on the bundle image."
        },
        "image": {
          "type": "string",
          "required": true,
          "default": null,
          "description": "Bundle image URL."
        },
        "imageAlt": {
          "type": "string",
          "required": true,
          "default": null,
          "description": "Bundle image alternative text."
        },
        "facts": {
          "type": "MerachBundleFact[]",
          "required": false,
          "default": null,
          "description": "Specification rows, typically three."
        },
        "summary": {
          "type": "string",
          "required": false,
          "default": null,
          "defaultExpression": "items.join(' + ')",
          "description": "Collapsed list title."
        },
        "items": {
          "type": "string[]",
          "required": false,
          "default": null,
          "description": "Contents of the selected bundle. Empty or absent hides the disclosure."
        }
      }
    },
    "MerachStoreNavItem": {
      "props": {
        "label": {
          "type": "string",
          "required": true,
          "default": null,
          "description": "列表内唯一，也是图标链接的可访问名称。"
        },
        "href": {
          "type": "string",
          "required": false,
          "default": null,
          "description": "有地址时保留原生链接，没有地址时渲染操作按钮。"
        },
        "onSelect": {
          "type": "() => void",
          "required": false,
          "default": null,
          "description": "链接跳转前、操作按钮点击时调用。"
        },
        "icon": {
          "type": "ReactNode",
          "required": false,
          "default": null,
          "description": "替换可见文字，例如下载徽章。"
        },
        "keywords": {
          "type": "string",
          "required": false,
          "default": null,
          "description": "附加搜索词。"
        }
      }
    },
    "MerachStoreTool": {
      "props": {
        "label": {
          "type": "string",
          "required": true,
          "default": null
        },
        "icon": {
          "type": "ReactNode",
          "required": true,
          "default": null
        },
        "onClick": {
          "type": "() => void",
          "required": true,
          "default": null
        },
        "count": {
          "type": "number",
          "required": false,
          "default": null,
          "description": "正整数显示购物袋角标，大于 99 时显示 99+。"
        }
      }
    },
    "MerachStoreFooterGroup": {
      "props": {
        "title": {
          "type": "string",
          "required": true,
          "default": null
        },
        "items": {
          "type": "MerachStoreNavItem[]",
          "required": true,
          "default": null
        },
        "moreItems": {
          "type": "MerachStoreNavItem[]",
          "required": false,
          "default": null,
          "description": "可选的第二列或第二组下载项。"
        }
      }
    }
  },
  "components": [
    {
      "name": "Image",
      "category": "media",
      "layer": "atoms",
      "file": "src/components/merach-ui/Image.tsx",
      "propsType": "MerachImageProps",
      "props": {
        "src": {
          "type": "string",
          "required": true,
          "default": null
        },
        "alt": {
          "type": "string",
          "required": false,
          "default": "",
          "description": "Alternative text; empty marks the image as decorative."
        },
        "width": {
          "type": "number | string",
          "required": false,
          "default": null,
          "description": "Intrinsic width in pixels, or any CSS width."
        },
        "height": {
          "type": "number | string",
          "required": false,
          "default": null,
          "description": "Intrinsic height in pixels, or any CSS height."
        },
        "aspectRatio": {
          "type": "number | string",
          "required": false,
          "default": null,
          "description": "CSS aspect-ratio of the frame, e.g. \`16 / 9\` or \`\\"4 / 3\\"\`."
        },
        "fit": {
          "type": "MerachImageFit",
          "required": false,
          "default": "cover"
        },
        "radius": {
          "type": "MerachImageRadius",
          "required": false,
          "default": "sm"
        },
        "lazy": {
          "type": "boolean",
          "required": false,
          "default": true,
          "description": "Lazy-load offscreen images."
        },
        "fallback": {
          "type": "ReactNode",
          "required": false,
          "default": null,
          "description": "Rendered in place of the image when it fails to load."
        },
        "placeholder": {
          "type": "ReactNode",
          "required": false,
          "default": null,
          "description": "Rendered over the frame until the image has loaded."
        },
        "caption": {
          "type": "ReactNode",
          "required": false,
          "default": null,
          "description": "Caption rendered below the image."
        },
        "previewable": {
          "type": "boolean",
          "required": false,
          "default": false,
          "description": "Open a full-screen preview on click / Enter / Space."
        },
        "open": {
          "type": "boolean",
          "required": false,
          "default": null,
          "description": "Controlled preview open state."
        },
        "defaultOpen": {
          "type": "boolean",
          "required": false,
          "default": false
        },
        "onOpenChange": {
          "type": "(open: boolean) => void",
          "required": false,
          "default": null,
          "description": "Fired when the preview opens or closes."
        },
        "className": {
          "type": "string",
          "required": false,
          "default": null,
          "description": "Extra classes for the component's styled element."
        },
        "style": {
          "type": "CSSProperties",
          "required": false,
          "default": null,
          "description": "Inline styles for the same element."
        }
      },
      "constraints": [
        "为有信息的图片提供 alt。装饰图片用空 alt。",
        "小圆角 4px，中圆角 6px，full 为圆形边缘。"
      ],
      "example": {
        "imports": [
          "Image"
        ],
        "tsx": "<Image src=\\"/assets/merach-mark.svg\\" alt=\\"Merach 品牌标识\\" width={80} height={80} />"
      }
    },
    {
      "name": "Watermark",
      "category": "protection",
      "layer": "atoms",
      "file": "src/components/merach-ui/Watermark.tsx",
      "propsType": "MerachWatermarkProps",
      "props": {
        "content": {
          "type": "string | string[]",
          "required": false,
          "default": "MERACH",
          "description": "Text or stacked lines to repeat."
        },
        "rotate": {
          "type": "number",
          "required": false,
          "default": -22,
          "description": "Rotation in degrees."
        },
        "opacity": {
          "type": "number",
          "required": false,
          "default": 0.08
        },
        "fontSize": {
          "type": "number",
          "required": false,
          "default": 13,
          "description": "Font size in pixels."
        },
        "gap": {
          "type": "[number, number]",
          "required": false,
          "default": [
            96,
            72
          ],
          "description": "Horizontal and vertical gap between tiles in pixels."
        },
        "zIndex": {
          "type": "number",
          "required": false,
          "default": 10
        },
        "fullPage": {
          "type": "boolean",
          "required": false,
          "default": false,
          "description": "Cover the viewport instead of the children container."
        },
        "children": {
          "type": "ReactNode",
          "required": false,
          "default": null
        },
        "className": {
          "type": "string",
          "required": false,
          "default": null,
          "description": "Extra classes for the component's styled element."
        },
        "style": {
          "type": "CSSProperties",
          "required": false,
          "default": null,
          "description": "Inline styles for the same element."
        }
      },
      "constraints": [
        "图层不拦截鼠标和触控。空文本隐藏水印。",
        "gap 按横向、纵向顺序传入像素。"
      ],
      "example": {
        "imports": [
          "Watermark"
        ],
        "tsx": "<Watermark content=\\"MERACH\\"><div>内部资料</div></Watermark>"
      }
    },
    {
      "name": "Button",
      "category": "actions",
      "layer": "molecules",
      "file": "src/components/merach-ui/Button.tsx",
      "propsType": "MerachButtonProps",
      "nativeAttributes": "Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'className'>",
      "props": {
        "variant": {
          "type": "MerachButtonVariant",
          "required": false,
          "default": null,
          "description": "Visual action hierarchy and surface pairing.",
          "defaultExpression": "preset === 'nav' ? 'ghost' : 'primary'"
        },
        "size": {
          "type": "MerachSize",
          "required": false,
          "default": "md",
          "description": "Minimum heights for sm / md / lg are 32 / 38 / 48px on phones and 32 / 44 / 48px on desktop."
        },
        "shape": {
          "type": "MerachButtonShape",
          "required": false,
          "default": "default",
          "description": "Default md has a 6px radius. sm and lg default to 4px. Explicit rounded keeps 4px and pill keeps 200px."
        },
        "type": {
          "type": "MerachButtonType",
          "required": false,
          "default": "button",
          "description": "Native button type."
        },
        "loading": {
          "type": "boolean",
          "required": false,
          "default": false,
          "description": "Shows a spinner and disables activation."
        },
        "disabled": {
          "type": "boolean",
          "required": false,
          "default": false,
          "description": "Disables activation."
        },
        "block": {
          "type": "boolean",
          "required": false,
          "default": false,
          "description": "Stretches to the container width."
        },
        "icon": {
          "type": "ReactNode",
          "required": false,
          "default": null,
          "description": "Leading decorative icon, replaced by the loading spinner."
        },
        "iconRight": {
          "type": "ReactNode",
          "required": false,
          "default": null,
          "description": "Trailing decorative icon, hidden while loading."
        },
        "children": {
          "type": "ReactNode",
          "required": false,
          "default": null,
          "description": "Button label or visual content. Name icon-only buttons with aria-label."
        },
        "className": {
          "type": "string",
          "required": false,
          "default": null,
          "description": "Extra classes for the component’s styled element."
        },
        "style": {
          "type": "CSSProperties",
          "required": false,
          "default": null,
          "description": "Inline styles for the same element."
        },
        "preset": {
          "type": "MerachButtonPreset",
          "required": false,
          "default": null,
          "description": "Homepage V3 CTA dimensions and corner radius. When set, overrides size and shape. Use variant for tone. For nav pass aria-label and an icon, 44px square with a 21px phone or 24px desktop glyph."
        }
      },
      "constraints": [
        "Default md up to 767px: 38px high, 6px radius. Desktop: 44px high, 6px radius. Presets override size and shape. See constraints.homepageV3.buttonMetricsPx. The secondary white bundle button is 40px high on phones.",
        "Brand fill #14C3FF with black text; danger fill #D32F2F with white text",
        "Use white and outline-white on dark hero media",
        "V3 hero: first action variant=\\"brand\\", second \\"white\\". Order in the DOM follows the breakpoint. Bundle: \\"white\\" for outlined secondary, \\"primary\\" for add."
      ],
      "example": {
        "imports": [
          "Button"
        ],
        "tsx": "<Button variant=\\"primary\\">查看详情</Button>"
      },
      "homepageExample": {
        "imports": [
          "Button"
        ],
        "tsx": "<Button preset=\\"hero\\" variant=\\"brand\\" onClick={() => {}}>Learn More</Button>"
      }
    },
    {
      "name": "Link",
      "category": "actions",
      "layer": "molecules",
      "file": "src/components/merach-ui/Link.tsx",
      "propsType": "MerachLinkProps",
      "nativeAttributes": "Omit<AnchorHTMLAttributes<HTMLAnchorElement>, 'className'>",
      "props": {
        "variant": {
          "type": "MerachLinkVariant",
          "required": false,
          "default": "default",
          "description": "Default text, brand text, or quiet secondary text."
        },
        "underline": {
          "type": "boolean",
          "required": false,
          "default": null,
          "defaultExpression": "true for the default variant, otherwise false",
          "description": "Keep the underline visible, or reveal it on hover and focus."
        },
        "external": {
          "type": "boolean",
          "required": false,
          "default": false,
          "description": "Use an external-link icon, open in a new tab and append noopener noreferrer."
        },
        "children": {
          "type": "ReactNode",
          "required": false,
          "default": null,
          "description": "Visible link label or content."
        },
        "className": {
          "type": "string",
          "required": false,
          "default": null,
          "description": "Extra classes for the component’s styled element."
        },
        "style": {
          "type": "CSSProperties",
          "required": false,
          "default": null,
          "description": "Inline styles for the same element."
        },
        "preset": {
          "type": "'app'",
          "required": false,
          "default": null,
          "description": "App download anchor with trailing chevron. Overrides text variant. 228 × 48px on phones and 258 × 56px on desktop, radius 4px."
        }
      },
      "constraints": [
        "Brand foreground #0077A8 on light surfaces and #14C3FF in dark mode"
      ],
      "example": {
        "imports": [
          "Link"
        ],
        "tsx": "<Link href=\\"/support\\" variant=\\"brand\\">查看支持</Link>"
      },
      "homepageExample": {
        "imports": [
          "Link"
        ],
        "tsx": "<Link preset=\\"app\\" href=\\"#downloads\\">Explore Our App</Link>"
      }
    },
    {
      "name": "Input",
      "category": "forms",
      "layer": "molecules",
      "file": "src/components/merach-ui/Input.tsx",
      "propsType": "MerachInputProps",
      "nativeAttributes": "Omit<InputHTMLAttributes<HTMLInputElement>, 'size' | 'prefix' | 'onChange'>",
      "props": {
        "value": {
          "type": "string",
          "required": false,
          "default": null,
          "description": "Controlled text value."
        },
        "defaultValue": {
          "type": "string",
          "required": false,
          "default": "",
          "description": "Initial uncontrolled text value."
        },
        "onChange": {
          "type": "(value: string) => void",
          "required": false,
          "default": null,
          "description": "Receives the new text, including an empty string when cleared."
        },
        "size": {
          "type": "MerachSize",
          "required": false,
          "default": "md",
          "description": "Field height and text size."
        },
        "shape": {
          "type": "MerachInputShape",
          "required": false,
          "default": "default",
          "description": "4px default field or 200px warm-surface pill."
        },
        "clearable": {
          "type": "boolean",
          "required": false,
          "default": false,
          "description": "Show a clear control when the value can be edited and is nonempty."
        },
        "maxLength": {
          "type": "number",
          "required": false,
          "default": null,
          "description": "Native character limit."
        },
        "showCount": {
          "type": "boolean",
          "required": false,
          "default": false,
          "description": "Display the character count when maxLength is set."
        },
        "label": {
          "type": "string",
          "required": false,
          "default": null,
          "description": "Visible label associated with the native input."
        },
        "prefix": {
          "type": "ReactNode",
          "required": false,
          "default": null,
          "description": "Decorative leading content."
        },
        "suffix": {
          "type": "ReactNode",
          "required": false,
          "default": null,
          "description": "Decorative trailing content."
        },
        "status": {
          "type": "MerachInputStatus",
          "required": false,
          "default": "default",
          "description": "Border and helper text state. Error also sets aria-invalid by default."
        },
        "helperText": {
          "type": "string",
          "required": false,
          "default": null,
          "description": "Supplementary text associated with the input."
        },
        "disabled": {
          "type": "boolean",
          "required": false,
          "default": false,
          "description": "Disables the native input."
        },
        "readOnly": {
          "type": "boolean",
          "required": false,
          "default": false,
          "description": "Prevents editing while allowing text selection."
        },
        "className": {
          "type": "string",
          "required": false,
          "default": null,
          "description": "Extra classes for the field wrapper."
        },
        "style": {
          "type": "InputHTMLAttributes<HTMLInputElement>['style']",
          "required": false,
          "default": null,
          "description": "Native inline styles for the input element."
        },
        "preset": {
          "type": "'subscribe'",
          "required": false,
          "default": null,
          "description": "8px radius. Height and inline padding are 53 / 16px on phones and 60 / 20px on desktop. Overrides size and shape. Pass type=\\"email\\" separately."
        }
      },
      "constraints": [
        "4px default, 200px pill, 8px subscribe preset.",
        "Supports native input attributes except size, prefix and onChange, which use the Merach API",
        "For type=\\"file\\", read files through a native form or event; onChange returns a string"
      ],
      "example": {
        "imports": [
          "Input"
        ],
        "tsx": "<Input label=\\"电子邮箱\\" type=\\"email\\" shape=\\"pill\\" clearable />"
      },
      "homepageExample": {
        "imports": [
          "Input"
        ],
        "tsx": "<Input preset=\\"subscribe\\" type=\\"email\\" aria-label=\\"Email address\\" placeholder=\\"Enter your e-mail\\" />"
      }
    },
    {
      "name": "InputNumber",
      "category": "forms",
      "layer": "molecules",
      "file": "src/components/merach-ui/InputNumber.tsx",
      "propsType": "MerachInputNumberProps",
      "props": {
        "value": {
          "type": "number",
          "required": false,
          "default": null,
          "description": "Controlled numeric value, normalized to the configured range."
        },
        "defaultValue": {
          "type": "number",
          "required": false,
          "default": 0,
          "description": "Initial uncontrolled number, normalized to the configured range."
        },
        "onChange": {
          "type": "(value: number) => void",
          "required": false,
          "default": null,
          "description": "Receives a committed numeric value."
        },
        "min": {
          "type": "number",
          "required": false,
          "default": 0,
          "description": "Lower numeric bound."
        },
        "max": {
          "type": "number",
          "required": false,
          "default": 9999,
          "description": "Upper numeric bound."
        },
        "step": {
          "type": "number",
          "required": false,
          "default": 1,
          "description": "Increment for buttons and arrow keys."
        },
        "digits": {
          "type": "number",
          "required": false,
          "default": null,
          "defaultExpression": "maximum decimal precision of step, min and max",
          "description": "Fixed decimal precision for stepping and formatting."
        },
        "size": {
          "type": "MerachSize",
          "required": false,
          "default": "md",
          "description": "Height and text size of the stepper."
        },
        "disabled": {
          "type": "boolean",
          "required": false,
          "default": false,
          "description": "Disables the input and step buttons."
        },
        "readOnly": {
          "type": "boolean",
          "required": false,
          "default": false,
          "description": "Keeps the value readable and disables editing or stepping."
        },
        "unit": {
          "type": "string",
          "required": false,
          "default": null,
          "description": "Decorative unit beside the number."
        },
        "id": {
          "type": "string",
          "required": false,
          "default": null,
          "description": "Native input ID for a corresponding HTML label."
        },
        "ariaLabel": {
          "type": "string",
          "required": false,
          "default": null,
          "defaultExpression": "数值 when id is omitted",
          "description": "Accessible name for the native input."
        },
        "className": {
          "type": "string",
          "required": false,
          "default": null,
          "description": "Extra classes for the component’s styled element."
        },
        "style": {
          "type": "CSSProperties",
          "required": false,
          "default": null,
          "description": "Inline styles for the same element."
        },
        "preset": {
          "type": "'bag'",
          "required": false,
          "default": null,
          "description": "Shopping bag stepper with 44px buttons and a non-editable output."
        },
        "decreaseLabel": {
          "type": "string",
          "required": false,
          "default": "减少",
          "description": "Accessible name for the decrement action."
        },
        "increaseLabel": {
          "type": "string",
          "required": false,
          "default": "增加",
          "description": "Accessible name for the increment action."
        }
      },
      "constraints": [
        "4px field radius",
        "Use finite bounds and a positive step; digit precision is limited to 0–100"
      ],
      "example": {
        "imports": [
          "InputNumber"
        ],
        "tsx": "<InputNumber ariaLabel=\\"阻力\\" min={1} max={32} defaultValue={8} unit=\\"档\\" />"
      },
      "homepageExample": {
        "imports": [
          "InputNumber"
        ],
        "tsx": "<InputNumber preset=\\"bag\\" defaultValue={1} ariaLabel=\\"Quantity\\" />"
      }
    },
    {
      "name": "Search",
      "category": "forms",
      "layer": "molecules",
      "file": "src/components/merach-ui/Search.tsx",
      "propsType": "MerachSearchProps",
      "props": {
        "value": {
          "type": "string",
          "required": false,
          "default": null
        },
        "defaultValue": {
          "type": "string",
          "required": false,
          "default": ""
        },
        "onChange": {
          "type": "(value: string) => void",
          "required": false,
          "default": null
        },
        "onSearch": {
          "type": "(value: string) => void",
          "required": false,
          "default": null,
          "description": "Fired on Enter, action button or suggestion click; receives \\"\\" when cleared."
        },
        "placeholder": {
          "type": "string",
          "required": false,
          "default": "搜索"
        },
        "size": {
          "type": "MerachSize",
          "required": false,
          "default": "md"
        },
        "shape": {
          "type": "MerachSearchShape",
          "required": false,
          "default": "pill",
          "description": "\`pill\` = 200px capsule on the warm gray-1 surface; \`default\` = 4px field."
        },
        "clearable": {
          "type": "boolean",
          "required": false,
          "default": true,
          "description": "Show a clear glyph when there is content."
        },
        "loading": {
          "type": "boolean",
          "required": false,
          "default": false,
          "description": "Replaces the search glyph with a spinner and blocks submission."
        },
        "shortcut": {
          "type": "string",
          "required": false,
          "default": null,
          "description": "Keyboard hint rendered at the right edge, e.g. \\"⌘K\\"."
        },
        "suggestions": {
          "type": "string[]",
          "required": false,
          "default": null,
          "description": "Clickable pill chips rendered below the field; clicking one commits the query."
        },
        "actionText": {
          "type": "string",
          "required": false,
          "default": null,
          "description": "Label of the optional right-hand search button."
        },
        "disabled": {
          "type": "boolean",
          "required": false,
          "default": false
        },
        "ariaLabel": {
          "type": "string",
          "required": false,
          "default": "搜索"
        },
        "className": {
          "type": "string",
          "required": false,
          "default": null,
          "description": "Applied to the form wrapper."
        },
        "style": {
          "type": "CSSProperties",
          "required": false,
          "default": null
        },
        "preset": {
          "type": "'store'",
          "required": false,
          "default": null,
          "description": "Storefront search. 45px tall, 4px corners, 12px padding. Overrides shape and size."
        },
        "autoFocus": {
          "type": "boolean",
          "required": false,
          "default": false,
          "description": "Focus the search field on mount."
        }
      },
      "constraints": [
        "通用搜索默认为 200px 胶囊。preset=\\"store\\" 独立渲染 45px 高、4px 圆角的商城搜索框。",
        "加载中暂停提交和建议词操作。清空时 onSearch 收到空字符串。",
        "在独立搜索表单中使用。"
      ],
      "example": {
        "imports": [
          "Search"
        ],
        "tsx": "<Search ariaLabel=\\"搜索设备\\" onSearch={(query) => console.log(query)} />"
      },
      "homepageExample": {
        "imports": [
          "Search"
        ],
        "tsx": "<Search preset=\\"store\\" ariaLabel=\\"Search equipment\\" />"
      }
    },
    {
      "name": "AutoComplete",
      "category": "forms",
      "layer": "molecules",
      "file": "src/components/merach-ui/AutoComplete.tsx",
      "propsType": "MerachAutoCompleteProps",
      "props": {
        "options": {
          "type": "Array<string | MerachAutoCompleteOption>",
          "required": true,
          "default": null,
          "description": "String entries are treated as \`{ value }\`."
        },
        "value": {
          "type": "string",
          "required": false,
          "default": null
        },
        "defaultValue": {
          "type": "string",
          "required": false,
          "default": ""
        },
        "onChange": {
          "type": "(value: string) => void",
          "required": false,
          "default": null
        },
        "onSelect": {
          "type": "(value: string, option: MerachAutoCompleteOption) => void",
          "required": false,
          "default": null,
          "description": "Fired when an option is chosen from the dropdown."
        },
        "filterOption": {
          "type": "boolean | MerachAutoCompleteFilter",
          "required": false,
          "default": true,
          "description": "\`true\` filters by case-insensitive substring match on label/value; a function decides per option."
        },
        "placeholder": {
          "type": "string",
          "required": false,
          "default": "请输入"
        },
        "label": {
          "type": "string",
          "required": false,
          "default": null
        },
        "emptyText": {
          "type": "string",
          "required": false,
          "default": "无匹配结果"
        },
        "size": {
          "type": "MerachSize",
          "required": false,
          "default": "md"
        },
        "shape": {
          "type": "MerachAutoCompleteShape",
          "required": false,
          "default": "default",
          "description": "\`default\` = 4px field; \`pill\` = 200px capsule on the warm gray-1 surface."
        },
        "disabled": {
          "type": "boolean",
          "required": false,
          "default": false
        },
        "clearable": {
          "type": "boolean",
          "required": false,
          "default": false
        },
        "className": {
          "type": "string",
          "required": false,
          "default": null
        },
        "style": {
          "type": "CSSProperties",
          "required": false,
          "default": null
        }
      },
      "constraints": [
        "为每个选项提供唯一 value。字符串选项用自身作为 value。",
        "支持方向键、Enter 与 Escape。默认输入框 4px，pill 为 200px。"
      ],
      "example": {
        "imports": [
          "AutoComplete"
        ],
        "tsx": "<AutoComplete label=\\"设备\\" options={[\\"Q1S\\", \\"W60\\"]} />"
      }
    },
    {
      "name": "InputTag",
      "category": "forms",
      "layer": "molecules",
      "file": "src/components/merach-ui/InputTag.tsx",
      "propsType": "MerachInputTagProps",
      "props": {
        "value": {
          "type": "string[]",
          "required": false,
          "default": null
        },
        "defaultValue": {
          "type": "string[]",
          "required": false,
          "default": []
        },
        "onChange": {
          "type": "(tags: string[]) => void",
          "required": false,
          "default": null
        },
        "placeholder": {
          "type": "string",
          "required": false,
          "default": "输入后按 Enter 添加"
        },
        "label": {
          "type": "string",
          "required": false,
          "default": null
        },
        "maxTags": {
          "type": "number",
          "required": false,
          "default": null,
          "description": "Maximum number of tags; further entries are ignored."
        },
        "allowDuplicate": {
          "type": "boolean",
          "required": false,
          "default": false,
          "description": "Allow the same tag to be added more than once."
        },
        "clearable": {
          "type": "boolean",
          "required": false,
          "default": false,
          "description": "Show a clear-all glyph when there are tags."
        },
        "disabled": {
          "type": "boolean",
          "required": false,
          "default": false
        },
        "readOnly": {
          "type": "boolean",
          "required": false,
          "default": false
        },
        "size": {
          "type": "MerachSize",
          "required": false,
          "default": "md"
        },
        "status": {
          "type": "MerachInputStatus",
          "required": false,
          "default": "default"
        },
        "helperText": {
          "type": "string",
          "required": false,
          "default": null
        },
        "className": {
          "type": "string",
          "required": false,
          "default": null
        },
        "style": {
          "type": "CSSProperties",
          "required": false,
          "default": null
        }
      },
      "constraints": [
        "空白标签会被忽略。默认拒绝重复标签。",
        "readOnly 和 disabled 都禁止增删标签。"
      ],
      "example": {
        "imports": [
          "InputTag"
        ],
        "tsx": "<InputTag label=\\"训练标签\\" defaultValue={[\\"有氧\\"]} />"
      }
    },
    {
      "name": "Upload",
      "category": "forms",
      "layer": "molecules",
      "file": "src/components/merach-ui/Upload.tsx",
      "propsType": "MerachUploadProps",
      "props": {
        "fileList": {
          "type": "MerachUploadFile[]",
          "required": false,
          "default": null
        },
        "defaultFileList": {
          "type": "MerachUploadFile[]",
          "required": false,
          "default": []
        },
        "onChange": {
          "type": "(fileList: MerachUploadFile[]) => void",
          "required": false,
          "default": null
        },
        "onUpload": {
          "type": "(file: File) => Promise<string | void> | string | void",
          "required": false,
          "default": null,
          "description": "Custom upload handler. Resolve with a preview URL (or void) to mark the file \`ready\`; reject to mark it \`error\`. When omitted, images get an object URL and a short simulated progress ends in \`ready\`."
        },
        "accept": {
          "type": "string",
          "required": false,
          "default": null,
          "description": "Comma-separated MIME types or extensions, e.g. \\"image/*,.pdf\\"."
        },
        "multiple": {
          "type": "boolean",
          "required": false,
          "default": false
        },
        "maxCount": {
          "type": "number",
          "required": false,
          "default": null,
          "description": "Maximum number of files; the dropzone hides once reached."
        },
        "maxSizeMB": {
          "type": "number",
          "required": false,
          "default": null,
          "description": "Per-file size limit; larger files are listed with an \`error\` status."
        },
        "listType": {
          "type": "MerachUploadListType",
          "required": false,
          "default": "list",
          "description": "\`list\` = rows with thumbnail, size, status and progress; \`picture-card\` = thumbnail grid."
        },
        "disabled": {
          "type": "boolean",
          "required": false,
          "default": false
        },
        "hint": {
          "type": "string",
          "required": false,
          "default": null,
          "description": "Extra guidance rendered under the dropzone title."
        },
        "className": {
          "type": "string",
          "required": false,
          "default": null
        },
        "style": {
          "type": "CSSProperties",
          "required": false,
          "default": null
        }
      },
      "constraints": [
        "accept 同时应用于选取和拖放。multiple 控制每次添加的文件数。",
        "自定义 onUpload 可返回预览 URL。省略时只模拟上传进度。",
        "受控模式需在 onChange 接受列表更新，才会启动新条目的上传。"
      ],
      "example": {
        "imports": [
          "Upload"
        ],
        "tsx": "<Upload accept=\\"image/*\\" maxCount={2} maxSizeMB={5} />"
      }
    },
    {
      "name": "Checkbox",
      "category": "forms",
      "layer": "molecules",
      "file": "src/components/merach-ui/Checkbox.tsx",
      "propsType": "MerachCheckboxProps",
      "props": {
        "value": {
          "type": "string | number",
          "required": false,
          "default": null,
          "description": "Option key inside CheckboxGroup. The group disables an option that omits its key."
        },
        "checked": {
          "type": "boolean",
          "required": false,
          "default": null,
          "description": "Controlled standalone checked state."
        },
        "defaultChecked": {
          "type": "boolean",
          "required": false,
          "default": false,
          "description": "Initial standalone checked state."
        },
        "onChange": {
          "type": "(checked: boolean) => void",
          "required": false,
          "default": null,
          "description": "Receives standalone checked state. Use the group onChange for grouped options."
        },
        "indeterminate": {
          "type": "boolean",
          "required": false,
          "default": false,
          "description": "Display a mixed state and set the native indeterminate property."
        },
        "ariaLabel": {
          "type": "string",
          "required": false,
          "default": null,
          "description": "Accessible name when a visible label is unavailable."
        },
        "disabled": {
          "type": "boolean",
          "required": false,
          "default": false,
          "description": "Disables the option."
        },
        "children": {
          "type": "ReactNode",
          "required": false,
          "default": null,
          "description": "Visible checkbox label."
        },
        "className": {
          "type": "string",
          "required": false,
          "default": null,
          "description": "Extra classes for the component’s styled element."
        },
        "style": {
          "type": "CSSProperties",
          "required": false,
          "default": null,
          "description": "Inline styles for the same element."
        }
      },
      "constraints": [
        "4px selection box",
        "Group value governs grouped options"
      ],
      "example": {
        "imports": [
          "Checkbox"
        ],
        "tsx": "<Checkbox defaultChecked>接收产品更新</Checkbox>"
      }
    },
    {
      "name": "CheckboxGroup",
      "category": "forms",
      "layer": "molecules",
      "file": "src/components/merach-ui/Checkbox.tsx",
      "propsType": "MerachCheckboxGroupProps",
      "props": {
        "value": {
          "type": "Array<string | number>",
          "required": false,
          "default": null,
          "description": "Controlled array of selected option keys."
        },
        "defaultValue": {
          "type": "Array<string | number>",
          "required": false,
          "default": [],
          "description": "Initial uncontrolled selection."
        },
        "onChange": {
          "type": "(value: Array<string | number>) => void",
          "required": false,
          "default": null,
          "description": "Receives the selected option keys."
        },
        "max": {
          "type": "number",
          "required": false,
          "default": null,
          "description": "Maximum selected keys. After reaching it, only selected options can be toggled."
        },
        "direction": {
          "type": "MerachCheckboxGroupDirection",
          "required": false,
          "default": "vertical",
          "description": "Vertical stack or horizontal wrap."
        },
        "disabled": {
          "type": "boolean",
          "required": false,
          "default": false,
          "description": "Disables every option."
        },
        "children": {
          "type": "ReactNode",
          "required": true,
          "default": null,
          "description": "Checkbox children with distinct value keys."
        },
        "ariaLabel": {
          "type": "string",
          "required": false,
          "default": null,
          "description": "Accessible name for the group."
        },
        "className": {
          "type": "string",
          "required": false,
          "default": null,
          "description": "Extra classes for the component’s styled element."
        },
        "style": {
          "type": "CSSProperties",
          "required": false,
          "default": null,
          "description": "Inline styles for the same element."
        }
      },
      "constraints": [
        "Use Checkbox children with unique string or number values"
      ],
      "example": {
        "imports": [
          "CheckboxGroup",
          "Checkbox"
        ],
        "tsx": "<CheckboxGroup ariaLabel=\\"产品类型\\" defaultValue={[\\"bike\\"]}><Checkbox value=\\"bike\\">健身车</Checkbox></CheckboxGroup>"
      }
    },
    {
      "name": "Radio",
      "category": "forms",
      "layer": "molecules",
      "file": "src/components/merach-ui/Radio.tsx",
      "propsType": "MerachRadioProps",
      "props": {
        "value": {
          "type": "unknown",
          "required": true,
          "default": null,
          "description": "Option value compared to the group value with Object.is. Undefined disables the option."
        },
        "children": {
          "type": "ReactNode",
          "required": false,
          "default": null,
          "description": "Visible option label."
        },
        "ariaLabel": {
          "type": "string",
          "required": false,
          "default": null,
          "description": "Accessible name when a visible label is unavailable."
        },
        "disabled": {
          "type": "boolean",
          "required": false,
          "default": false,
          "description": "Disables the option."
        },
        "className": {
          "type": "string",
          "required": false,
          "default": null,
          "description": "Extra classes for the component’s styled element."
        },
        "style": {
          "type": "CSSProperties",
          "required": false,
          "default": null,
          "description": "Inline styles for the same element."
        },
        "tierLabel": {
          "type": "ReactNode",
          "required": false,
          "default": null,
          "description": "Bundle heading next to the selected mark."
        },
        "amount": {
          "type": "ReactNode",
          "required": false,
          "default": null,
          "description": "Optional amount displayed below the bundle description."
        }
      },
      "constraints": [
        "Requires RadioGroup"
      ],
      "example": {
        "imports": [
          "RadioGroup",
          "Radio"
        ],
        "tsx": "<RadioGroup ariaLabel=\\"颜色\\" defaultValue=\\"black\\"><Radio value=\\"black\\">黑色</Radio></RadioGroup>"
      },
      "homepageExample": {
        "imports": [
          "Radio",
          "RadioGroup"
        ],
        "tsx": "<RadioGroup variant=\\"bundle\\" defaultValue=\\"2\\" ariaLabel=\\"Packages\\">\\n      <Radio value=\\"1\\" tierLabel=\\"Standard\\" amount=\\"$399\\">Corner Gym</Radio>\\n      <Radio value=\\"2\\" tierLabel=\\"Essential\\" amount=\\"$399\\">Corner Gym</Radio>\\n    </RadioGroup>"
      }
    },
    {
      "name": "RadioGroup",
      "category": "forms",
      "layer": "molecules",
      "file": "src/components/merach-ui/Radio.tsx",
      "propsType": "MerachRadioGroupProps",
      "typeParameters": "T = unknown",
      "props": {
        "value": {
          "type": "T",
          "required": false,
          "default": null,
          "description": "Controlled selected option value."
        },
        "defaultValue": {
          "type": "T",
          "required": false,
          "default": null,
          "description": "Initial uncontrolled option value."
        },
        "onChange": {
          "type": "(value: T) => void",
          "required": false,
          "default": null,
          "description": "Receives the selected option value."
        },
        "direction": {
          "type": "MerachRadioGroupDirection",
          "required": false,
          "default": "horizontal",
          "description": "Horizontal wrap or vertical stack."
        },
        "variant": {
          "type": "MerachRadioVariant",
          "required": false,
          "default": "dot",
          "description": "Native dot, pill or bundle tier selection. Bundle uses one to three columns with 4px mobile or 8px desktop gaps."
        },
        "disabled": {
          "type": "boolean",
          "required": false,
          "default": false,
          "description": "Disables every option."
        },
        "children": {
          "type": "ReactNode",
          "required": true,
          "default": null,
          "description": "Radio options with distinct values compatible with T."
        },
        "ariaLabel": {
          "type": "string",
          "required": false,
          "default": null,
          "description": "Accessible name for the group."
        },
        "className": {
          "type": "string",
          "required": false,
          "default": null,
          "description": "Extra classes for the component’s styled element."
        },
        "style": {
          "type": "CSSProperties",
          "required": false,
          "default": null,
          "description": "Inline styles for the same element."
        }
      },
      "constraints": [
        "Use matching option values, with stable references for object values"
      ],
      "example": {
        "imports": [
          "RadioGroup",
          "Radio"
        ],
        "tsx": "<RadioGroup ariaLabel=\\"颜色\\" defaultValue=\\"black\\"><Radio value=\\"black\\">黑色</Radio></RadioGroup>"
      },
      "homepageExample": {
        "imports": [
          "Radio",
          "RadioGroup"
        ],
        "tsx": "<RadioGroup variant=\\"bundle\\" defaultValue=\\"2\\" ariaLabel=\\"Packages\\">\\n      <Radio value=\\"1\\" tierLabel=\\"Standard\\" amount=\\"$399\\">Corner Gym</Radio>\\n      <Radio value=\\"2\\" tierLabel=\\"Essential\\" amount=\\"$399\\">Corner Gym</Radio>\\n    </RadioGroup>"
      }
    },
    {
      "name": "Dropdown",
      "category": "actions",
      "layer": "molecules",
      "file": "src/components/merach-ui/Dropdown.tsx",
      "propsType": "MerachDropdownProps",
      "props": {
        "items": {
          "type": "MerachDropdownItem[]",
          "required": true,
          "default": null
        },
        "onSelect": {
          "type": "(key: string, item: MerachDropdownItem) => void",
          "required": false,
          "default": null,
          "description": "Fired when an enabled item is chosen."
        },
        "placement": {
          "type": "MerachDropdownPlacement",
          "required": false,
          "default": "bottom-start"
        },
        "trigger": {
          "type": "MerachDropdownTrigger",
          "required": false,
          "default": "click"
        },
        "open": {
          "type": "boolean",
          "required": false,
          "default": null,
          "defaultExpression": "Uncontrolled visibility starts closed.",
          "description": "Controlled visibility."
        },
        "onOpenChange": {
          "type": "(open: boolean) => void",
          "required": false,
          "default": null,
          "description": "Request a visibility change (Escape, click outside, selection)."
        },
        "disabled": {
          "type": "boolean",
          "required": false,
          "default": false
        },
        "children": {
          "type": "ReactNode",
          "required": true,
          "default": null,
          "description": "Trigger element; receives \`aria-expanded\` and \`aria-haspopup\`."
        },
        "className": {
          "type": "string",
          "required": false,
          "default": null
        },
        "style": {
          "type": "CSSProperties",
          "required": false,
          "default": null
        }
      },
      "constraints": [
        "为每项提供唯一 key 和可访问名称。",
        "使用能接收 id 和 ARIA 属性的按钮作为触发器。"
      ],
      "example": {
        "imports": [
          "Dropdown",
          "Button"
        ],
        "tsx": "<Dropdown items={[{ key: \\"edit\\", label: \\"编辑\\" }]}><Button>操作</Button></Dropdown>"
      }
    },
    {
      "name": "Select",
      "category": "forms",
      "layer": "molecules",
      "file": "src/components/merach-ui/Select.tsx",
      "propsType": "MerachSelectProps",
      "props": {
        "options": {
          "type": "MerachSelectOption[]",
          "required": true,
          "default": null
        },
        "value": {
          "type": "string | string[]",
          "required": false,
          "default": null,
          "description": "Controlled selection: a string, or an array in multiple mode."
        },
        "defaultValue": {
          "type": "string | string[]",
          "required": false,
          "default": null,
          "defaultExpression": "\\"\\" in single mode; [] in multiple mode."
        },
        "onChange": {
          "type": "(value: string | string[]) => void",
          "required": false,
          "default": null,
          "description": "Receives the selected value; arrays in multiple mode."
        },
        "multiple": {
          "type": "boolean",
          "required": false,
          "default": false
        },
        "searchable": {
          "type": "boolean",
          "required": false,
          "default": false,
          "description": "Renders a filter input inside the panel."
        },
        "clearable": {
          "type": "boolean",
          "required": false,
          "default": false,
          "description": "Shows a clear glyph when a value is present."
        },
        "placeholder": {
          "type": "string",
          "required": false,
          "default": "请选择"
        },
        "label": {
          "type": "string",
          "required": false,
          "default": null
        },
        "helperText": {
          "type": "string",
          "required": false,
          "default": null
        },
        "status": {
          "type": "MerachSelectStatus",
          "required": false,
          "default": "default"
        },
        "size": {
          "type": "MerachSize",
          "required": false,
          "default": "md"
        },
        "disabled": {
          "type": "boolean",
          "required": false,
          "default": false
        },
        "emptyText": {
          "type": "string",
          "required": false,
          "default": "无匹配选项"
        },
        "className": {
          "type": "string",
          "required": false,
          "default": null
        },
        "style": {
          "type": "CSSProperties",
          "required": false,
          "default": null
        }
      },
      "constraints": [
        "单选用字符串，多选用字符串数组。选项 value 应唯一。",
        "为控件提供 label。搜索匹配 value、文本标签与 description。"
      ],
      "example": {
        "imports": [
          "Select"
        ],
        "tsx": "<Select label=\\"训练目标\\" options={[{ value: \\"cardio\\", label: \\"有氧\\" }]} />"
      }
    },
    {
      "name": "Cascader",
      "category": "forms",
      "layer": "molecules",
      "file": "src/components/merach-ui/Cascader.tsx",
      "propsType": "MerachCascaderProps",
      "props": {
        "options": {
          "type": "MerachCascaderOption[]",
          "required": true,
          "default": null
        },
        "value": {
          "type": "string[]",
          "required": false,
          "default": null,
          "description": "Controlled path of selected values, one per level."
        },
        "defaultValue": {
          "type": "string[]",
          "required": false,
          "default": []
        },
        "onChange": {
          "type": "(values: string[], selectedOptions: MerachCascaderOption[]) => void",
          "required": false,
          "default": null,
          "description": "Receives the committed path and the matching options."
        },
        "separator": {
          "type": "string",
          "required": false,
          "default": " / ",
          "description": "Text between path labels in the trigger."
        },
        "placeholder": {
          "type": "string",
          "required": false,
          "default": "请选择"
        },
        "label": {
          "type": "string",
          "required": false,
          "default": null
        },
        "clearable": {
          "type": "boolean",
          "required": false,
          "default": false,
          "description": "Shows a clear glyph when a path is selected."
        },
        "changeOnSelect": {
          "type": "boolean",
          "required": false,
          "default": false,
          "description": "Commit every clicked level, not only leaves."
        },
        "size": {
          "type": "MerachSize",
          "required": false,
          "default": "md"
        },
        "disabled": {
          "type": "boolean",
          "required": false,
          "default": false
        },
        "className": {
          "type": "string",
          "required": false,
          "default": null
        },
        "style": {
          "type": "CSSProperties",
          "required": false,
          "default": null
        }
      },
      "constraints": [
        "value 的顺序为从根到叶。每组同级选项的 value 唯一。",
        "默认选择叶节点时提交，changeOnSelect 可提交中间层。"
      ],
      "example": {
        "imports": [
          "Cascader"
        ],
        "tsx": "<Cascader label=\\"地区\\" options={[{ label: \\"中国\\", value: \\"cn\\", children: [{ label: \\"深圳\\", value: \\"sz\\" }] }]} />"
      }
    },
    {
      "name": "TimePicker",
      "category": "forms",
      "layer": "molecules",
      "file": "src/components/merach-ui/TimePicker.tsx",
      "propsType": "MerachTimePickerProps",
      "props": {
        "value": {
          "type": "string",
          "required": false,
          "default": null,
          "description": "Controlled value as \`HH:mm\` (or \`HH:mm:ss\` with \`showSeconds\`). An empty string means unset."
        },
        "defaultValue": {
          "type": "string",
          "required": false,
          "default": ""
        },
        "onChange": {
          "type": "(value: string) => void",
          "required": false,
          "default": null,
          "description": "Fired when \\"此刻\\" or \\"确定\\" commits a time, or when the value is cleared."
        },
        "showSeconds": {
          "type": "boolean",
          "required": false,
          "default": false,
          "description": "Renders a Second column and emits \`HH:mm:ss\`."
        },
        "minuteStep": {
          "type": "number",
          "required": false,
          "default": 1,
          "description": "Interval between the options listed in the Minute column."
        },
        "placeholder": {
          "type": "string",
          "required": false,
          "default": "请选择时间"
        },
        "label": {
          "type": "string",
          "required": false,
          "default": null
        },
        "clearable": {
          "type": "boolean",
          "required": false,
          "default": false,
          "description": "Shows a clear glyph when a value is set."
        },
        "size": {
          "type": "MerachSize",
          "required": false,
          "default": "md"
        },
        "disabled": {
          "type": "boolean",
          "required": false,
          "default": false
        },
        "className": {
          "type": "string",
          "required": false,
          "default": null,
          "description": "Applied to the field wrapper."
        },
        "style": {
          "type": "CSSProperties",
          "required": false,
          "default": null
        }
      },
      "constraints": [
        "使用 24 小时制 HH:mm 或 HH:mm:ss。",
        "minuteStep 只定义分钟列的可选项。"
      ],
      "example": {
        "imports": [
          "TimePicker"
        ],
        "tsx": "<TimePicker label=\\"训练时间\\" defaultValue=\\"06:30\\" />"
      }
    },
    {
      "name": "DatePicker",
      "category": "forms",
      "layer": "molecules",
      "file": "src/components/merach-ui/DatePicker.tsx",
      "propsType": "MerachDatePickerProps",
      "props": {
        "value": {
          "type": "string",
          "required": false,
          "default": null,
          "description": "Controlled value as \`YYYY-MM-DD\`. An empty string means unset."
        },
        "defaultValue": {
          "type": "string",
          "required": false,
          "default": ""
        },
        "onChange": {
          "type": "(value: string) => void",
          "required": false,
          "default": null,
          "description": "Fired when a day or \\"今天\\" is chosen, or when the value is cleared."
        },
        "placeholder": {
          "type": "string",
          "required": false,
          "default": "请选择日期"
        },
        "label": {
          "type": "string",
          "required": false,
          "default": null
        },
        "clearable": {
          "type": "boolean",
          "required": false,
          "default": false,
          "description": "Shows a clear glyph when a value is set."
        },
        "minDate": {
          "type": "string",
          "required": false,
          "default": null,
          "description": "Earliest selectable day (\`YYYY-MM-DD\`); earlier days are disabled."
        },
        "maxDate": {
          "type": "string",
          "required": false,
          "default": null,
          "description": "Latest selectable day (\`YYYY-MM-DD\`); later days are disabled."
        },
        "size": {
          "type": "MerachSize",
          "required": false,
          "default": "md"
        },
        "disabled": {
          "type": "boolean",
          "required": false,
          "default": false
        },
        "className": {
          "type": "string",
          "required": false,
          "default": null,
          "description": "Applied to the field wrapper."
        },
        "style": {
          "type": "CSSProperties",
          "required": false,
          "default": null
        }
      },
      "constraints": [
        "日期与上下界使用本地日历 YYYY-MM-DD，边界包含当天。"
      ],
      "example": {
        "imports": [
          "DatePicker"
        ],
        "tsx": "<DatePicker label=\\"开始日期\\" defaultValue=\\"2026-12-01\\" />"
      }
    },
    {
      "name": "ColorPicker",
      "category": "forms",
      "layer": "molecules",
      "file": "src/components/merach-ui/ColorPicker.tsx",
      "propsType": "MerachColorPickerProps",
      "props": {
        "value": {
          "type": "string",
          "required": false,
          "default": null,
          "description": "Controlled value as \`#RRGGBB\` (uppercase)."
        },
        "defaultValue": {
          "type": "string",
          "required": false,
          "default": "#14C3FF"
        },
        "onChange": {
          "type": "(value: string) => void",
          "required": false,
          "default": null,
          "description": "Fired with an uppercase \`#RRGGBB\` string on every committed change."
        },
        "presets": {
          "type": "string[]",
          "required": false,
          "default": [
            "#000000",
            "#101820",
            "#14C3FF",
            "#0077A8",
            "#08D994",
            "#FF7049",
            "#179DFC",
            "#A7C7FF",
            "#D32F2F",
            "#5F646A",
            "#F9F8F5",
            "#FFFFFF"
          ],
          "description": "Preset swatches listed in the panel."
        },
        "showText": {
          "type": "boolean",
          "required": false,
          "default": true,
          "description": "Shows the HEX code next to the chip on the trigger."
        },
        "label": {
          "type": "string",
          "required": false,
          "default": null
        },
        "disabled": {
          "type": "boolean",
          "required": false,
          "default": false
        },
        "className": {
          "type": "string",
          "required": false,
          "default": null,
          "description": "Applied to the field wrapper."
        },
        "style": {
          "type": "CSSProperties",
          "required": false,
          "default": null
        }
      },
      "constraints": [
        "支持三位和六位 HEX，输出大写 #RRGGBB。"
      ],
      "example": {
        "imports": [
          "ColorPicker"
        ],
        "tsx": "<ColorPicker label=\\"强调色\\" defaultValue=\\"#14C3FF\\" />"
      }
    },
    {
      "name": "TreeSelect",
      "category": "forms",
      "layer": "molecules",
      "file": "src/components/merach-ui/TreeSelect.tsx",
      "propsType": "MerachTreeSelectProps",
      "props": {
        "treeData": {
          "type": "MerachTreeSelectNode[]",
          "required": true,
          "default": null
        },
        "value": {
          "type": "string | string[]",
          "required": false,
          "default": null,
          "description": "Controlled selection: a string, or an array in multiple mode."
        },
        "defaultValue": {
          "type": "string | string[]",
          "required": false,
          "default": null,
          "defaultExpression": "\\"\\" in single mode; [] in multiple mode."
        },
        "onChange": {
          "type": "(value: string | string[]) => void",
          "required": false,
          "default": null,
          "description": "Receives the selected value; arrays in multiple mode."
        },
        "multiple": {
          "type": "boolean",
          "required": false,
          "default": false,
          "description": "Link parent and child checkboxes."
        },
        "searchable": {
          "type": "boolean",
          "required": false,
          "default": false,
          "description": "Renders a filter input inside the panel."
        },
        "clearable": {
          "type": "boolean",
          "required": false,
          "default": false,
          "description": "Shows a clear glyph when a value is present."
        },
        "defaultExpandAll": {
          "type": "boolean",
          "required": false,
          "default": false,
          "description": "Expand every parent node on mount."
        },
        "placeholder": {
          "type": "string",
          "required": false,
          "default": "请选择"
        },
        "label": {
          "type": "string",
          "required": false,
          "default": null
        },
        "size": {
          "type": "MerachSize",
          "required": false,
          "default": "md"
        },
        "disabled": {
          "type": "boolean",
          "required": false,
          "default": false
        },
        "className": {
          "type": "string",
          "required": false,
          "default": null
        },
        "style": {
          "type": "CSSProperties",
          "required": false,
          "default": null
        }
      },
      "constraints": [
        "树节点 key 全树唯一。单选用字符串，多选用字符串数组。",
        "禁用节点无法直接选择，联动时保留其选择状态。"
      ],
      "example": {
        "imports": [
          "TreeSelect"
        ],
        "tsx": "<TreeSelect label=\\"设备类别\\" treeData={[{ key: \\"bike\\", title: \\"健身车\\" }]} />"
      }
    },
    {
      "name": "Switch",
      "category": "forms",
      "layer": "molecules",
      "file": "src/components/merach-ui/Switch.tsx",
      "propsType": "MerachSwitchProps",
      "props": {
        "checked": {
          "type": "boolean",
          "required": false,
          "default": null,
          "description": "Controlled on/off state."
        },
        "defaultChecked": {
          "type": "boolean",
          "required": false,
          "default": false,
          "description": "Initial uncontrolled on/off state."
        },
        "onChange": {
          "type": "(checked: boolean) => void",
          "required": false,
          "default": null,
          "description": "Receives the new checked state."
        },
        "loading": {
          "type": "boolean",
          "required": false,
          "default": false,
          "description": "Shows a thumb spinner and blocks activation."
        },
        "disabled": {
          "type": "boolean",
          "required": false,
          "default": false,
          "description": "Disables activation."
        },
        "size": {
          "type": "MerachSwitchSize",
          "required": false,
          "default": "md",
          "description": "Track and thumb scale."
        },
        "label": {
          "type": "ReactNode",
          "required": false,
          "default": null,
          "description": "Visible label beside the switch."
        },
        "ariaLabel": {
          "type": "string",
          "required": false,
          "default": null,
          "defaultExpression": "visible label, falling back to 开关",
          "description": "Accessible name. Overrides the visible label for assistive technology if supplied."
        },
        "description": {
          "type": "ReactNode",
          "required": false,
          "default": null,
          "description": "Visible and programmatically associated supporting copy."
        },
        "id": {
          "type": "string",
          "required": false,
          "default": null,
          "description": "ID for the switch button."
        },
        "className": {
          "type": "string",
          "required": false,
          "default": null,
          "description": "Extra classes for the switch button."
        },
        "style": {
          "type": "CSSProperties",
          "required": false,
          "default": null,
          "description": "Inline styles for the switch button."
        }
      },
      "constraints": [
        "Provide label or ariaLabel for the action"
      ],
      "example": {
        "imports": [
          "Switch"
        ],
        "tsx": "<Switch label=\\"产品更新\\" defaultChecked />"
      }
    },
    {
      "name": "Rate",
      "category": "forms",
      "layer": "molecules",
      "file": "src/components/merach-ui/Rate.tsx",
      "propsType": "MerachRateProps",
      "props": {
        "value": {
          "type": "number",
          "required": false,
          "default": null,
          "description": "Controlled rating."
        },
        "defaultValue": {
          "type": "number",
          "required": false,
          "default": 0,
          "description": "Initial uncontrolled rating."
        },
        "onChange": {
          "type": "(value: number) => void",
          "required": false,
          "default": null,
          "description": "Receives the new rating."
        },
        "count": {
          "type": "number",
          "required": false,
          "default": 5,
          "description": "Number of stars, clamped to 1–100."
        },
        "allowHalf": {
          "type": "boolean",
          "required": false,
          "default": false,
          "description": "Allow half-star values."
        },
        "readOnly": {
          "type": "boolean",
          "required": false,
          "default": null,
          "description": "Show a static rating with an accessible value.",
          "defaultExpression": "preset === 'review'"
        },
        "disabled": {
          "type": "boolean",
          "required": false,
          "default": false,
          "description": "Disables changing the rating."
        },
        "size": {
          "type": "MerachRateSize",
          "required": false,
          "default": "md",
          "description": "Star and gap scale."
        },
        "ariaLabel": {
          "type": "string",
          "required": false,
          "default": null,
          "defaultExpression": "评分",
          "description": "Accessible label for the rating control."
        },
        "className": {
          "type": "string",
          "required": false,
          "default": null,
          "description": "Extra classes for the component’s styled element."
        },
        "style": {
          "type": "CSSProperties",
          "required": false,
          "default": null,
          "description": "Inline styles for the same element."
        },
        "preset": {
          "type": "'review'",
          "required": false,
          "default": null,
          "description": "White review stars on a dark image. Read-only by default."
        }
      },
      "constraints": [
        "Count is limited to 1–100; rating is clamped to 0–count"
      ],
      "example": {
        "imports": [
          "Rate"
        ],
        "tsx": "<Rate value={4.5} allowHalf readOnly ariaLabel=\\"用户评分\\" />"
      },
      "homepageExample": {
        "imports": [
          "Rate"
        ],
        "tsx": "<Rate preset=\\"review\\" value={5} ariaLabel=\\"Review\\" />"
      }
    },
    {
      "name": "Slider",
      "category": "forms",
      "layer": "molecules",
      "file": "src/components/merach-ui/Slider.tsx",
      "propsType": "MerachSliderProps",
      "props": {
        "value": {
          "type": "number",
          "required": false,
          "default": null,
          "description": "Controlled number within the configured bounds."
        },
        "defaultValue": {
          "type": "number",
          "required": false,
          "default": null,
          "defaultExpression": "min",
          "description": "Initial uncontrolled value."
        },
        "onChange": {
          "type": "(value: number) => void",
          "required": false,
          "default": null,
          "description": "Receives the new number."
        },
        "min": {
          "type": "number",
          "required": false,
          "default": 0,
          "description": "Lower bound."
        },
        "max": {
          "type": "number",
          "required": false,
          "default": 100,
          "description": "Upper bound."
        },
        "step": {
          "type": "number",
          "required": false,
          "default": 1,
          "description": "Increment for pointer and keyboard changes."
        },
        "showValue": {
          "type": "boolean",
          "required": false,
          "default": false,
          "description": "Show the current value next to the track."
        },
        "unit": {
          "type": "string",
          "required": false,
          "default": null,
          "description": "Suffix for the value and accessible readout."
        },
        "marks": {
          "type": "number[] | Record<number, string>",
          "required": false,
          "default": null,
          "description": "Tick values or a map from values to visible labels."
        },
        "color": {
          "type": "string",
          "required": false,
          "default": null,
          "defaultExpression": "MERACH.starRiver",
          "description": "CSS color of the filled track."
        },
        "disabled": {
          "type": "boolean",
          "required": false,
          "default": false,
          "description": "Disables interaction."
        },
        "ariaLabel": {
          "type": "string",
          "required": false,
          "default": null,
          "defaultExpression": "数值",
          "description": "Accessible name for the slider."
        },
        "className": {
          "type": "string",
          "required": false,
          "default": null,
          "description": "Extra classes for the component’s styled element."
        },
        "style": {
          "type": "CSSProperties",
          "required": false,
          "default": null,
          "description": "Inline styles for the same element."
        }
      },
      "constraints": [
        "Use finite bounds and a positive step"
      ],
      "example": {
        "imports": [
          "Slider"
        ],
        "tsx": "<Slider ariaLabel=\\"阻力\\" min={1} max={32} defaultValue={8} showValue unit=\\"档\\" />"
      }
    },
    {
      "name": "Avatar",
      "category": "data-display",
      "layer": "molecules",
      "file": "src/components/merach-ui/Avatar.tsx",
      "propsType": "MerachAvatarProps",
      "props": {
        "src": {
          "type": "string",
          "required": false,
          "default": null,
          "description": "Image URL. Falls back to initials on error."
        },
        "alt": {
          "type": "string",
          "required": false,
          "default": null,
          "defaultExpression": "name",
          "description": "Accessible name. Uses name when omitted. Pass an empty string for a decorative avatar."
        },
        "name": {
          "type": "string",
          "required": false,
          "default": "",
          "description": "Text used to derive up to two uppercase fallback characters."
        },
        "size": {
          "type": "number",
          "required": false,
          "default": null,
          "description": "Size in pixels.",
          "defaultExpression": "preset === 'review' ? (phone ? 30 : 35) : 36"
        },
        "shape": {
          "type": "MerachAvatarShape",
          "required": false,
          "default": "circle",
          "description": "Circular or rounded square frame."
        },
        "className": {
          "type": "string",
          "required": false,
          "default": null,
          "description": "Extra classes for the component’s styled element."
        },
        "style": {
          "type": "CSSProperties",
          "required": false,
          "default": null,
          "description": "Inline styles for the same element."
        },
        "preset": {
          "type": "'review'",
          "required": false,
          "default": null,
          "description": "Circular review avatar. 30px phone, 35px desktop. Pass size to override."
        }
      },
      "constraints": [
        "Circular default; square uses 10px radius"
      ],
      "example": {
        "imports": [
          "Avatar"
        ],
        "tsx": "<Avatar name=\\"Merach\\" size={36} />"
      },
      "homepageExample": {
        "imports": [
          "Avatar"
        ],
        "tsx": "<Avatar preset=\\"review\\" name=\\"Liam Wilson\\" />"
      }
    },
    {
      "name": "Badge",
      "category": "data-display",
      "layer": "molecules",
      "file": "src/components/merach-ui/Badge.tsx",
      "propsType": "MerachBadgeProps",
      "props": {
        "value": {
          "type": "number | string",
          "required": false,
          "default": null,
          "description": "Numeric count or label. Missing or empty value hides the badge unless dot is true."
        },
        "max": {
          "type": "number",
          "required": false,
          "default": 99,
          "description": "Numeric count above which the badge renders the cap followed by a plus sign."
        },
        "dot": {
          "type": "boolean",
          "required": false,
          "default": false,
          "description": "Show a status dot instead of a count."
        },
        "intent": {
          "type": "MerachBadgeIntent",
          "required": false,
          "default": null,
          "description": "Semantic foreground and background pairing.",
          "defaultExpression": "preset === 'bag' ? 'brand' : 'danger'"
        },
        "children": {
          "type": "ReactNode",
          "required": false,
          "default": null,
          "description": "Optional anchor content. Omit it for a standalone badge."
        },
        "className": {
          "type": "string",
          "required": false,
          "default": null,
          "description": "Extra classes for the dot or count bubble."
        },
        "style": {
          "type": "CSSProperties",
          "required": false,
          "default": null,
          "description": "Inline styles for the dot or count bubble."
        },
        "preset": {
          "type": "'bag'",
          "required": false,
          "default": null,
          "description": "16px brand count. Hides a zero quantity."
        }
      },
      "constraints": [
        "Use a labelled trigger or nearby text to communicate a decorative dot"
      ],
      "example": {
        "imports": [
          "Badge",
          "Button"
        ],
        "tsx": "<Badge value={5}><Button aria-label=\\"购物车，5 件商品\\">购物车</Button></Badge>"
      },
      "homepageExample": {
        "imports": [
          "Badge"
        ],
        "tsx": "<Badge preset=\\"bag\\" value={1} />"
      }
    },
    {
      "name": "Tag",
      "category": "data-display",
      "layer": "molecules",
      "file": "src/components/merach-ui/Tag.tsx",
      "propsType": "MerachTagProps",
      "props": {
        "variant": {
          "type": "MerachTagVariant",
          "required": false,
          "default": "soft",
          "description": "Solid, tinted, or outline treatment."
        },
        "intent": {
          "type": "MerachIntent",
          "required": false,
          "default": "default",
          "description": "Semantic color pairing."
        },
        "size": {
          "type": "MerachTagSize",
          "required": false,
          "default": "md",
          "description": "Tag height and type size."
        },
        "shape": {
          "type": "MerachTagShape",
          "required": false,
          "default": "default",
          "description": "4px default tag or 200px search suggestion pill."
        },
        "closeable": {
          "type": "boolean",
          "required": false,
          "default": false,
          "description": "Show the remove button."
        },
        "onClose": {
          "type": "() => void",
          "required": false,
          "default": null,
          "description": "Handles removal. Without a handler, closing hides the tag locally."
        },
        "icon": {
          "type": "ReactNode",
          "required": false,
          "default": null,
          "description": "Optional leading decorative icon."
        },
        "children": {
          "type": "ReactNode",
          "required": false,
          "default": null,
          "description": "Visible tag label."
        },
        "className": {
          "type": "string",
          "required": false,
          "default": null,
          "description": "Extra classes for the component’s styled element."
        },
        "style": {
          "type": "CSSProperties",
          "required": false,
          "default": null,
          "description": "Inline styles for the same element."
        },
        "preset": {
          "type": "'savings' | 'discount'",
          "required": false,
          "default": null,
          "description": "V3 promo text preset. Overrides variant, intent, shape and size. Use savings for a 6px price tag and discount for a 4px image badge."
        }
      },
      "constraints": [
        "4px default or 200px pill",
        "Use black text on solid brand fill and white text on solid danger fill"
      ],
      "example": {
        "imports": [
          "Tag"
        ],
        "tsx": "<Tag variant=\\"solid\\" intent=\\"brand\\">新品</Tag>"
      },
      "homepageExample": {
        "imports": [
          "Tag"
        ],
        "tsx": "<Tag preset=\\"discount\\">20% OFF</Tag>"
      }
    },
    {
      "name": "Progress",
      "category": "data-display",
      "layer": "molecules",
      "file": "src/components/merach-ui/Progress.tsx",
      "propsType": "MerachProgressProps",
      "props": {
        "percent": {
          "type": "number",
          "required": true,
          "default": null,
          "description": "Completion percentage, clamped to 0–100."
        },
        "showText": {
          "type": "boolean",
          "required": false,
          "default": false,
          "description": "Show a rounded numeric percentage."
        },
        "label": {
          "type": "string",
          "required": false,
          "default": null,
          "description": "Visible caption above the bar."
        },
        "ariaLabel": {
          "type": "string",
          "required": false,
          "default": null,
          "defaultExpression": "label, falling back to 进度",
          "description": "Accessible name for the progress bar."
        },
        "color": {
          "type": "string",
          "required": false,
          "default": "#14C3FF",
          "description": "CSS color for the fill."
        },
        "strokeHeight": {
          "type": "number",
          "required": false,
          "default": 8,
          "description": "Track height in pixels."
        },
        "darkSurface": {
          "type": "boolean",
          "required": false,
          "default": false,
          "description": "Use light text and a translucent white track on dark surfaces."
        },
        "className": {
          "type": "string",
          "required": false,
          "default": null,
          "description": "Extra classes for the component’s styled element."
        },
        "style": {
          "type": "CSSProperties",
          "required": false,
          "default": null,
          "description": "Inline styles for the same element."
        }
      },
      "constraints": [
        "Percent is clamped to 0–100",
        "Use darkSurface for a manually dark background"
      ],
      "example": {
        "imports": [
          "Progress"
        ],
        "tsx": "<Progress percent={64} label=\\"训练进度\\" showText />"
      }
    },
    {
      "name": "Price",
      "category": "data-display",
      "layer": "molecules",
      "file": "src/components/merach-ui/Price.tsx",
      "propsType": "MerachPriceProps",
      "props": {
        "price": {
          "type": "number | string",
          "required": true,
          "default": null,
          "description": "Current numeric price or display string. Numeric strings are formatted and other strings render as text."
        },
        "originalPrice": {
          "type": "number | string",
          "required": false,
          "default": null,
          "description": "Optional original price, formatted with strikethrough when numeric."
        },
        "symbol": {
          "type": "string",
          "required": false,
          "default": "¥",
          "description": "Currency symbol shown before a numeric price."
        },
        "digits": {
          "type": "number",
          "required": false,
          "default": 2,
          "description": "Decimal precision for numeric prices."
        },
        "thousands": {
          "type": "boolean",
          "required": false,
          "default": true,
          "description": "Group the integer part with thousands separators."
        },
        "size": {
          "type": "MerachPriceSize",
          "required": false,
          "default": "md",
          "description": "Price text scale."
        },
        "tone": {
          "type": "MerachPriceTone",
          "required": false,
          "default": "default",
          "description": "Default, brand or promotion text color."
        },
        "tag": {
          "type": "ReactNode",
          "required": false,
          "default": null,
          "description": "Optional adjacent label such as a Tag."
        },
        "className": {
          "type": "string",
          "required": false,
          "default": null,
          "description": "Extra classes for the component’s styled element."
        },
        "style": {
          "type": "CSSProperties",
          "required": false,
          "default": null,
          "description": "Inline styles for the same element."
        },
        "preset": {
          "type": "'bundle'",
          "required": false,
          "default": null,
          "description": "V3 full-size current and struck-through amounts with the optional tag. Overrides size only."
        }
      },
      "constraints": [
        "Uses JavaScript number precision for numeric values"
      ],
      "example": {
        "imports": [
          "Price"
        ],
        "tsx": "<Price price={399} originalPrice={499} symbol=\\"$\\" tone=\\"promo\\" />"
      },
      "homepageExample": {
        "imports": [
          "Price",
          "Tag"
        ],
        "tsx": "<Price preset=\\"bundle\\" price={399} originalPrice={498} symbol=\\"$\\" tag={<Tag preset=\\"savings\\">Save $99</Tag>} />"
      }
    },
    {
      "name": "Tabs",
      "category": "navigation",
      "layer": "molecules",
      "file": "src/components/merach-ui/Tabs.tsx",
      "propsType": "MerachTabsProps",
      "props": {
        "items": {
          "type": "MerachTabItem[]",
          "required": true,
          "default": null,
          "description": "Tab descriptors with stable keys and optional panel content."
        },
        "value": {
          "type": "string",
          "required": false,
          "default": null,
          "description": "Controlled active key."
        },
        "defaultValue": {
          "type": "string",
          "required": false,
          "default": null,
          "defaultExpression": "first enabled item key",
          "description": "Initial uncontrolled active key."
        },
        "onChange": {
          "type": "(key: string) => void",
          "required": false,
          "default": null,
          "description": "Receives the selected tab key."
        },
        "variant": {
          "type": "MerachTabsVariant",
          "required": false,
          "default": "line",
          "description": "Underline, pill or V3 segmented switch."
        },
        "ariaLabel": {
          "type": "string",
          "required": false,
          "default": null,
          "defaultExpression": "选项卡",
          "description": "Accessible name for the tab list."
        },
        "className": {
          "type": "string",
          "required": false,
          "default": null,
          "description": "Extra classes for the tab list."
        },
        "style": {
          "type": "CSSProperties",
          "required": false,
          "default": null,
          "description": "Inline styles for the tab list."
        },
        "segmentSize": {
          "type": "MerachSegmentSize",
          "required": false,
          "default": "category",
          "description": "Proportions for the segmented track only."
        }
      },
      "constraints": [
        "Use unique item keys; pair tab content with its item",
        "Arrow keys, Home and End navigate enabled tabs",
        "With segmented and no panels use group + aria-pressed. With panels use tablist. Hover changes only the cursor."
      ],
      "example": {
        "imports": [
          "Tabs"
        ],
        "tsx": "<Tabs items={[{ key: \\"specs\\", label: \\"参数\\", content: \\"32 档阻力\\" }]} />"
      },
      "homepageExample": {
        "imports": [
          "Tabs"
        ],
        "tsx": "<Tabs variant=\\"segmented\\" segmentSize=\\"category\\" ariaLabel=\\"Browse\\" items={[{ key: \\"equipment\\", label: \\"By Equipment\\" }, { key: \\"goal\\", label: \\"By Goal\\" }]} />"
      }
    },
    {
      "name": "Breadcrumb",
      "category": "navigation",
      "layer": "molecules",
      "file": "src/components/merach-ui/Breadcrumb.tsx",
      "propsType": "MerachBreadcrumbProps",
      "props": {
        "items": {
          "type": "MerachBreadcrumbItem[]",
          "required": true,
          "default": null,
          "description": "Ordered trail. The last item is the current page."
        },
        "separator": {
          "type": "ReactNode",
          "required": false,
          "default": null,
          "defaultExpression": "decorative ChevronRight icon",
          "description": "Decorative separator rendered between items."
        },
        "ariaLabel": {
          "type": "string",
          "required": false,
          "default": "面包屑",
          "description": "Accessible name for the breadcrumb navigation."
        },
        "className": {
          "type": "string",
          "required": false,
          "default": null,
          "description": "Extra classes for the component’s styled element."
        },
        "style": {
          "type": "CSSProperties",
          "required": false,
          "default": null,
          "description": "Inline styles for the same element."
        }
      },
      "constraints": [
        "Place the current page last"
      ],
      "example": {
        "imports": [
          "Breadcrumb"
        ],
        "tsx": "<Breadcrumb items={[{ label: \\"首页\\", href: \\"/\\" }, { label: \\"健身车\\" }]} />"
      }
    },
    {
      "name": "Steps",
      "category": "navigation",
      "layer": "molecules",
      "file": "src/components/merach-ui/Steps.tsx",
      "propsType": "MerachStepsProps",
      "props": {
        "items": {
          "type": "MerachStepItem[]",
          "required": true,
          "default": null,
          "description": "Ordered step descriptions."
        },
        "current": {
          "type": "number",
          "required": true,
          "default": null,
          "description": "Zero-based active step. Earlier enabled steps are complete."
        },
        "direction": {
          "type": "MerachStepsDirection",
          "required": false,
          "default": "horizontal",
          "description": "Horizontal or vertical layout."
        },
        "className": {
          "type": "string",
          "required": false,
          "default": null,
          "description": "Extra classes for the component’s styled element."
        },
        "style": {
          "type": "CSSProperties",
          "required": false,
          "default": null,
          "description": "Inline styles for the same element."
        }
      },
      "constraints": [
        "Current is zero-based; disabled steps render pending"
      ],
      "example": {
        "imports": [
          "Steps"
        ],
        "tsx": "<Steps current={1} items={[{ title: \\"加入购物车\\" }, { title: \\"确认订单\\" }]} />"
      }
    },
    {
      "name": "Anchor",
      "category": "navigation",
      "layer": "molecules",
      "file": "src/components/merach-ui/Anchor.tsx",
      "propsType": "MerachAnchorProps",
      "props": {
        "items": {
          "type": "MerachAnchorItem[]",
          "required": true,
          "default": null
        },
        "title": {
          "type": "ReactNode",
          "required": false,
          "default": null,
          "description": "Optional heading rendered above the rail."
        },
        "activeKey": {
          "type": "string",
          "required": false,
          "default": null
        },
        "defaultActiveKey": {
          "type": "string",
          "required": false,
          "default": null
        },
        "onChange": {
          "type": "(key: string) => void",
          "required": false,
          "default": null,
          "description": "Fired when the active key changes by click or scroll."
        },
        "offsetTop": {
          "type": "number",
          "required": false,
          "default": 16,
          "description": "Gap kept above the target section when scrolling, in pixels."
        },
        "className": {
          "type": "string",
          "required": false,
          "default": null,
          "description": "Extra classes for the component's styled element."
        },
        "style": {
          "type": "CSSProperties",
          "required": false,
          "default": null,
          "description": "Inline styles for the same element."
        }
      },
      "constraints": [
        "章节 href 使用指向真实 DOM id 的哈希。其他链接保留原生导航。"
      ],
      "example": {
        "imports": [
          "Anchor"
        ],
        "tsx": "<><Anchor items={[{ key: \\"usage\\", href: \\"#usage\\", title: \\"用法\\" }]} /><section id=\\"usage\\">设备用法</section></>"
      }
    },
    {
      "name": "Pagination",
      "category": "navigation",
      "layer": "molecules",
      "file": "src/components/merach-ui/Pagination.tsx",
      "propsType": "MerachPaginationProps",
      "props": {
        "total": {
          "type": "number",
          "required": true,
          "default": null,
          "description": "Total number of records."
        },
        "pageSize": {
          "type": "number",
          "required": false,
          "default": 10,
          "description": "Number of records per page."
        },
        "current": {
          "type": "number",
          "required": false,
          "default": null,
          "description": "Controlled one-based page number."
        },
        "defaultCurrent": {
          "type": "number",
          "required": false,
          "default": 1,
          "description": "Initial uncontrolled one-based page number."
        },
        "onChange": {
          "type": "(page: number) => void",
          "required": false,
          "default": null,
          "description": "Receives the selected page number."
        },
        "showTotal": {
          "type": "boolean",
          "required": false,
          "default": false,
          "description": "Show the total record count."
        },
        "disabled": {
          "type": "boolean",
          "required": false,
          "default": false,
          "description": "Disables page changes."
        },
        "className": {
          "type": "string",
          "required": false,
          "default": null,
          "description": "Extra classes for the component’s styled element."
        },
        "style": {
          "type": "CSSProperties",
          "required": false,
          "default": null,
          "description": "Inline styles for the same element."
        }
      },
      "constraints": [
        "Pages are one-based",
        "Use a finite total and positive pageSize"
      ],
      "example": {
        "imports": [
          "Pagination"
        ],
        "tsx": "<Pagination total={126} defaultCurrent={1} showTotal />"
      }
    },
    {
      "name": "Dialog",
      "category": "feedback",
      "layer": "molecules",
      "file": "src/components/merach-ui/Dialog.tsx",
      "propsType": "MerachDialogProps",
      "props": {
        "open": {
          "type": "boolean",
          "required": true,
          "default": null,
          "description": "Controlled modal visibility."
        },
        "onClose": {
          "type": "() => void",
          "required": true,
          "default": null,
          "description": "Handles cancel, Escape and backdrop dismissal. Also handles confirm when onConfirm is absent."
        },
        "title": {
          "type": "React.ReactNode",
          "required": false,
          "default": null,
          "description": "Heading and accessible name for the dialog. If omitted, the accessible name is 弹窗."
        },
        "description": {
          "type": "React.ReactNode",
          "required": false,
          "default": null,
          "description": "Introductory copy associated with the dialog."
        },
        "confirmText": {
          "type": "string",
          "required": false,
          "default": "确定",
          "description": "Confirm action label."
        },
        "cancelText": {
          "type": "string",
          "required": false,
          "default": "取消",
          "description": "Cancel action label."
        },
        "onConfirm": {
          "type": "() => void",
          "required": false,
          "default": null,
          "defaultExpression": "onClose",
          "description": "Handles confirmation. The caller controls whether to close the dialog."
        },
        "confirmLoading": {
          "type": "boolean",
          "required": false,
          "default": false,
          "description": "Shows a confirm spinner and disables both action buttons."
        },
        "danger": {
          "type": "boolean",
          "required": false,
          "default": false,
          "description": "Use the destructive confirm button color pairing."
        },
        "showCancel": {
          "type": "boolean",
          "required": false,
          "default": true,
          "description": "Render the cancel action."
        },
        "children": {
          "type": "React.ReactNode",
          "required": false,
          "default": null,
          "description": "Optional body content."
        },
        "className": {
          "type": "string",
          "required": false,
          "default": null,
          "description": "Extra classes for the dialog panel."
        },
        "style": {
          "type": "CSSProperties",
          "required": false,
          "default": null,
          "description": "Inline styles for the dialog panel."
        },
        "preset": {
          "type": "'store'",
          "required": false,
          "default": null,
          "description": "Storefront panel, maximum width 440px. 16px corners with a 44px corner close button."
        },
        "closeLabel": {
          "type": "string",
          "required": false,
          "default": "关闭",
          "description": "Accessible name of corner close button."
        },
        "showActions": {
          "type": "boolean",
          "required": false,
          "default": true,
          "description": "Show footer actions. Disable for search, menu and information-only panels."
        }
      },
      "constraints": [
        "Default panel: 16px radius, 520px maximum, 24px padding, 4px backdrop blur. Store: 16px radius, 440px maximum, 32px padding (24px below 375px), no blur.",
        "Native modal focus and scroll management"
      ],
      "example": {
        "imports": [
          "Dialog"
        ],
        "reactImports": [
          "useState"
        ],
        "setup": "const [open, setOpen] = useState(false);",
        "tsx": "<Dialog open={open} onClose={() => setOpen(false)} title=\\"移除商品？\\" danger />"
      },
      "homepageExample": {
        "imports": [
          "Dialog"
        ],
        "tsx": "<Dialog preset=\\"store\\" open={open} onClose={() => setOpen(false)} title=\\"Corner Gym\\" showCancel={false} confirmText=\\"Add to Cart\\" />",
        "reactImports": [
          "useState"
        ],
        "setup": "const [open, setOpen] = useState(true);"
      }
    },
    {
      "name": "Drawer",
      "category": "feedback",
      "layer": "molecules",
      "file": "src/components/merach-ui/Drawer.tsx",
      "propsType": "MerachDrawerProps",
      "props": {
        "open": {
          "type": "boolean",
          "required": true,
          "default": null,
          "description": "Controlled drawer visibility."
        },
        "onClose": {
          "type": "() => void",
          "required": true,
          "default": null,
          "description": "Handles the close button, Escape and backdrop dismissal."
        },
        "side": {
          "type": "MerachDrawerSide",
          "required": false,
          "default": "right",
          "description": "Edge from which the drawer opens."
        },
        "tone": {
          "type": "MerachDrawerTone",
          "required": false,
          "default": "surface",
          "description": "Themed overlay surface or dark homepage drawer."
        },
        "title": {
          "type": "React.ReactNode",
          "required": false,
          "default": null,
          "description": "Panel heading and accessible name. If omitted, the accessible name is 抽屉."
        },
        "children": {
          "type": "React.ReactNode",
          "required": false,
          "default": null,
          "description": "Scrollable main content."
        },
        "footer": {
          "type": "React.ReactNode",
          "required": false,
          "default": null,
          "description": "Optional content below the scrolling body."
        },
        "size": {
          "type": "number | string",
          "required": false,
          "default": 340,
          "description": "Width for side drawers or height for top/bottom sheets. Numbers are pixels, strings are CSS lengths."
        },
        "closeable": {
          "type": "boolean",
          "required": false,
          "default": true,
          "description": "Show the close button in the drawer header."
        },
        "className": {
          "type": "string",
          "required": false,
          "default": null,
          "description": "Extra classes for the drawer panel."
        },
        "style": {
          "type": "CSSProperties",
          "required": false,
          "default": null,
          "description": "Inline styles for the drawer panel, applied after its size."
        }
      },
      "constraints": [
        "16px exposed corners on top and bottom sheets; side drawers align square to the edge",
        "Dark drawer surface is #111111"
      ],
      "example": {
        "imports": [
          "Drawer"
        ],
        "reactImports": [
          "useState"
        ],
        "setup": "const [open, setOpen] = useState(false);",
        "tsx": "<Drawer open={open} onClose={() => setOpen(false)} side=\\"bottom\\" title=\\"筛选\\">筛选内容</Drawer>"
      }
    },
    {
      "name": "Alert",
      "category": "feedback",
      "layer": "molecules",
      "file": "src/components/merach-ui/Alert.tsx",
      "propsType": "MerachAlertProps",
      "props": {
        "intent": {
          "type": "MerachAlertIntent",
          "required": false,
          "default": "info",
          "description": "Semantic tone and icon."
        },
        "title": {
          "type": "ReactNode",
          "required": false,
          "default": null,
          "description": "Summary of the alert."
        },
        "description": {
          "type": "ReactNode",
          "required": false,
          "default": null,
          "description": "Content after the title."
        },
        "closeable": {
          "type": "boolean",
          "required": false,
          "default": false,
          "description": "Show the dismissal button."
        },
        "onClose": {
          "type": "() => void",
          "required": false,
          "default": null,
          "description": "Handles dismissal. Without a handler, closing hides the alert locally."
        },
        "children": {
          "type": "ReactNode",
          "required": false,
          "default": null,
          "description": "Additional content after the description."
        },
        "className": {
          "type": "string",
          "required": false,
          "default": null,
          "description": "Extra classes for the component’s styled element."
        },
        "style": {
          "type": "CSSProperties",
          "required": false,
          "default": null,
          "description": "Inline styles for the same element."
        }
      },
      "constraints": [
        "6px alert radius",
        "Use intent-specific text shades on tinted surfaces"
      ],
      "example": {
        "imports": [
          "Alert"
        ],
        "tsx": "<Alert intent=\\"warning\\" title=\\"库存紧张\\" description=\\"请确认商品数量\\" />"
      }
    },
    {
      "name": "Toast",
      "category": "feedback",
      "layer": "molecules",
      "file": "src/components/merach-ui/Alert.tsx",
      "propsType": "MerachToastProps",
      "props": {
        "open": {
          "type": "boolean",
          "required": true,
          "default": null,
          "description": "Controlled banner visibility."
        },
        "onClose": {
          "type": "() => void",
          "required": true,
          "default": null,
          "description": "Handles manual or timed dismissal. The caller sets open to false."
        },
        "intent": {
          "type": "MerachToastIntent",
          "required": false,
          "default": "success",
          "description": "Semantic icon tone."
        },
        "title": {
          "type": "ReactNode",
          "required": true,
          "default": null,
          "description": "Primary live-region message."
        },
        "description": {
          "type": "ReactNode",
          "required": false,
          "default": null,
          "description": "Optional supporting copy."
        },
        "duration": {
          "type": "number",
          "required": false,
          "default": 3000,
          "description": "Auto-dismiss delay in milliseconds. Zero disables auto-dismiss."
        },
        "className": {
          "type": "string",
          "required": false,
          "default": null,
          "description": "Extra classes for the visible toast pill."
        },
        "style": {
          "type": "CSSProperties",
          "required": false,
          "default": null,
          "description": "Inline styles for the visible toast pill."
        },
        "preset": {
          "type": "'store'",
          "required": false,
          "default": null,
          "description": "Bottom-aligned storefront notification. 24px offset plus safe area."
        }
      },
      "constraints": [
        "200px pill. The store preset is a black bottom notification with a 24px safe-area offset. The default is top-aligned and adapts to the theme.",
        "Timer pauses while hovered by a non-touch pointer or focused"
      ],
      "example": {
        "imports": [
          "Toast"
        ],
        "reactImports": [
          "useState"
        ],
        "setup": "const [open, setOpen] = useState(false);",
        "tsx": "<Toast open={open} onClose={() => setOpen(false)} title=\\"已加入购物车\\" />"
      },
      "homepageExample": {
        "imports": [
          "Toast"
        ],
        "tsx": "<Toast preset=\\"store\\" open={open} onClose={() => setOpen(false)} title=\\"Added to bag\\" />",
        "reactImports": [
          "useState"
        ],
        "setup": "const [open, setOpen] = useState(true);"
      }
    },
    {
      "name": "Message",
      "category": "feedback",
      "layer": "molecules",
      "file": "src/components/merach-ui/Message.tsx",
      "propsType": "MerachMessageProps",
      "props": {
        "open": {
          "type": "boolean",
          "required": true,
          "default": null
        },
        "onClose": {
          "type": "() => void",
          "required": true,
          "default": null
        },
        "intent": {
          "type": "MerachMessageIntent",
          "required": false,
          "default": "info"
        },
        "content": {
          "type": "ReactNode",
          "required": true,
          "default": null
        },
        "duration": {
          "type": "number",
          "required": false,
          "default": 3000,
          "description": "Auto-dismiss delay in milliseconds. Set to 0 to disable the timer."
        },
        "className": {
          "type": "string",
          "required": false,
          "default": null,
          "description": "Extra classes for the component's styled element."
        },
        "style": {
          "type": "CSSProperties",
          "required": false,
          "default": null,
          "description": "Inline styles for the same element."
        }
      },
      "constraints": [
        "200px 圆角。duration=0 禁用自动关闭。",
        "在 onClose 中更新 open。悬停或聚焦离开后重新计时。"
      ],
      "example": {
        "imports": [
          "Message"
        ],
        "tsx": "<Message open={open} onClose={() => setOpen(false)} content=\\"已保存\\" />",
        "reactImports": [
          "useState"
        ],
        "setup": "const [open, setOpen] = useState(true);"
      }
    },
    {
      "name": "MessageList",
      "category": "feedback",
      "layer": "molecules",
      "file": "src/components/merach-ui/Message.tsx",
      "propsType": "MerachMessageListProps",
      "props": {
        "items": {
          "type": "MerachMessageItem[]",
          "required": true,
          "default": null
        },
        "onDismiss": {
          "type": "(id: string) => void",
          "required": false,
          "default": null,
          "description": "Fired when an item is dismissed by timer or close button."
        },
        "className": {
          "type": "string",
          "required": false,
          "default": null,
          "description": "Extra classes for the component's styled element."
        },
        "style": {
          "type": "CSSProperties",
          "required": false,
          "default": null,
          "description": "Inline styles for the same element."
        }
      },
      "constraints": [
        "每项使用稳定且唯一的 id。",
        "在 onDismiss 中移除对应项。省略回调时静态展示。"
      ],
      "example": {
        "imports": [
          "MessageList"
        ],
        "tsx": "<MessageList items={items} onDismiss={(id) => setItems(items.filter((item) => item.id !== id))} />",
        "reactImports": [
          "useState"
        ],
        "setup": "const [items, setItems] = useState([{ id: \\"saved\\", content: \\"已保存\\" }]);"
      }
    },
    {
      "name": "Notification",
      "category": "feedback",
      "layer": "molecules",
      "file": "src/components/merach-ui/Notification.tsx",
      "propsType": "MerachNotificationProps",
      "props": {
        "open": {
          "type": "boolean",
          "required": true,
          "default": null
        },
        "onClose": {
          "type": "() => void",
          "required": true,
          "default": null
        },
        "intent": {
          "type": "MerachNotificationIntent",
          "required": false,
          "default": "info"
        },
        "placement": {
          "type": "MerachNotificationPlacement",
          "required": false,
          "default": "top-right"
        },
        "title": {
          "type": "ReactNode",
          "required": false,
          "default": null
        },
        "description": {
          "type": "ReactNode",
          "required": false,
          "default": null
        },
        "action": {
          "type": "ReactNode",
          "required": false,
          "default": null,
          "description": "Extra content rendered below the description, e.g. action buttons."
        },
        "closeable": {
          "type": "boolean",
          "required": false,
          "default": true
        },
        "duration": {
          "type": "number",
          "required": false,
          "default": 4500,
          "description": "Auto-dismiss delay in milliseconds. Set to 0 to disable the timer."
        },
        "inline": {
          "type": "boolean",
          "required": false,
          "default": false,
          "description": "Render statically in-flow (ignores \`open\`, \`placement\` and \`duration\`) for previews."
        },
        "className": {
          "type": "string",
          "required": false,
          "default": null,
          "description": "Extra classes for the component's styled element."
        },
        "style": {
          "type": "CSSProperties",
          "required": false,
          "default": null,
          "description": "Inline styles for the same element."
        }
      },
      "constraints": [
        "6px 圆角。duration=0 禁用自动关闭。",
        "浮动模式在 onClose 中更新 open。inline 模式忽略 open、placement 和 duration。"
      ],
      "example": {
        "imports": [
          "Notification"
        ],
        "tsx": "<Notification open={open} onClose={() => setOpen(false)} title=\\"训练提醒\\" />",
        "reactImports": [
          "useState"
        ],
        "setup": "const [open, setOpen] = useState(true);"
      }
    },
    {
      "name": "Popover",
      "category": "feedback",
      "layer": "molecules",
      "file": "src/components/merach-ui/Popover.tsx",
      "propsType": "MerachPopoverProps",
      "props": {
        "title": {
          "type": "ReactNode",
          "required": false,
          "default": null,
          "description": "Bold heading at the top of the card."
        },
        "content": {
          "type": "ReactNode",
          "required": false,
          "default": null,
          "description": "Card body; may hold controls and links."
        },
        "placement": {
          "type": "MerachPopoverPlacement",
          "required": false,
          "default": "top",
          "description": "Preferred side of the trigger; flips to the opposite side when the viewport lacks room."
        },
        "trigger": {
          "type": "MerachPopoverTrigger",
          "required": false,
          "default": "click"
        },
        "open": {
          "type": "boolean",
          "required": false,
          "default": null,
          "defaultExpression": "Uncontrolled visibility starts at defaultOpen.",
          "description": "Controlled visibility."
        },
        "defaultOpen": {
          "type": "boolean",
          "required": false,
          "default": false
        },
        "onOpenChange": {
          "type": "(open: boolean) => void",
          "required": false,
          "default": null,
          "description": "Request a visibility change (trigger, Escape, click outside, focus leaving)."
        },
        "children": {
          "type": "ReactNode",
          "required": true,
          "default": null,
          "description": "Trigger element; receives \`id\`, \`aria-haspopup\`, \`aria-expanded\` and \`aria-controls\`."
        },
        "panelClassName": {
          "type": "string",
          "required": false,
          "default": null,
          "description": "Extra classes for the floating card."
        },
        "className": {
          "type": "string",
          "required": false,
          "default": null,
          "description": "Extra classes for the inline trigger wrapper."
        },
        "style": {
          "type": "CSSProperties",
          "required": false,
          "default": null,
          "description": "Inline styles for the trigger wrapper."
        }
      },
      "constraints": [
        "6px 面板，空间不足会调整方向。",
        "触发按钮需能接收 id 与 ARIA 属性。交互式内容优先使用 click。"
      ],
      "example": {
        "imports": [
          "Popover",
          "Button"
        ],
        "tsx": "<Popover title=\\"发货说明\\" content=\\"通常 48 小时内发货\\"><Button>查看说明</Button></Popover>"
      }
    },
    {
      "name": "Popconfirm",
      "category": "feedback",
      "layer": "molecules",
      "file": "src/components/merach-ui/Popconfirm.tsx",
      "propsType": "MerachPopconfirmProps",
      "props": {
        "title": {
          "type": "ReactNode",
          "required": false,
          "default": "确认执行此操作？"
        },
        "description": {
          "type": "ReactNode",
          "required": false,
          "default": null,
          "description": "Secondary line under the title."
        },
        "confirmText": {
          "type": "ReactNode",
          "required": false,
          "default": "确认"
        },
        "cancelText": {
          "type": "ReactNode",
          "required": false,
          "default": "取消"
        },
        "danger": {
          "type": "boolean",
          "required": false,
          "default": false,
          "description": "Switches the icon tone and the confirm button to \`variant=\\"danger\\"\` (#D32F2F)."
        },
        "placement": {
          "type": "MerachPopconfirmPlacement",
          "required": false,
          "default": "top",
          "description": "Preferred side of the trigger; flips when the viewport lacks room."
        },
        "onConfirm": {
          "type": "() => void",
          "required": false,
          "default": null,
          "description": "Fired after the confirm button is pressed; the card closes afterwards."
        },
        "onCancel": {
          "type": "() => void",
          "required": false,
          "default": null,
          "description": "Fired after the cancel button is pressed; the card closes afterwards."
        },
        "open": {
          "type": "boolean",
          "required": false,
          "default": null,
          "defaultExpression": "Uncontrolled visibility starts closed.",
          "description": "Controlled visibility."
        },
        "onOpenChange": {
          "type": "(open: boolean) => void",
          "required": false,
          "default": null,
          "description": "Request a visibility change (trigger, Escape, click outside, confirm, cancel)."
        },
        "disabled": {
          "type": "boolean",
          "required": false,
          "default": false
        },
        "children": {
          "type": "ReactNode",
          "required": true,
          "default": null,
          "description": "Trigger element."
        },
        "className": {
          "type": "string",
          "required": false,
          "default": null,
          "description": "Extra classes for the inline trigger wrapper."
        },
        "style": {
          "type": "CSSProperties",
          "required": false,
          "default": null,
          "description": "Inline styles for the trigger wrapper."
        }
      },
      "constraints": [
        "danger 使用 #D32F2F 实底和白色确认按钮文字。",
        "受控模式在 onOpenChange 中同步 open。"
      ],
      "example": {
        "imports": [
          "Popconfirm",
          "Button"
        ],
        "tsx": "<Popconfirm danger title=\\"移除设备？\\" onConfirm={() => {}}><Button>移除</Button></Popconfirm>"
      }
    },
    {
      "name": "Tooltip",
      "category": "feedback",
      "layer": "molecules",
      "file": "src/components/merach-ui/Tooltip.tsx",
      "propsType": "MerachTooltipProps",
      "props": {
        "content": {
          "type": "ReactNode",
          "required": true,
          "default": null,
          "description": "Supplementary display content."
        },
        "placement": {
          "type": "MerachTooltipPlacement",
          "required": false,
          "default": "top",
          "description": "Preferred edge of the trigger."
        },
        "open": {
          "type": "boolean",
          "required": false,
          "default": null,
          "defaultExpression": "hover or focus in uncontrolled mode",
          "description": "Controlled visibility. Omit for hover and focus behavior."
        },
        "onOpenChange": {
          "type": "(open: boolean) => void",
          "required": false,
          "default": null,
          "description": "Requests dismissal when Escape is pressed in controlled mode."
        },
        "children": {
          "type": "ReactNode",
          "required": true,
          "default": null,
          "description": "Trigger content. Prefer a focusable element."
        },
        "className": {
          "type": "string",
          "required": false,
          "default": null,
          "description": "Extra classes for the trigger wrapper."
        },
        "style": {
          "type": "CSSProperties",
          "required": false,
          "default": null,
          "description": "Inline styles for the trigger wrapper."
        }
      },
      "constraints": [
        "Use short, supplementary text with a keyboard-accessible trigger"
      ],
      "example": {
        "imports": [
          "Tooltip",
          "Button"
        ],
        "tsx": "<Tooltip content=\\"查看产品参数\\"><Button>参数</Button></Tooltip>"
      }
    },
    {
      "name": "Result",
      "category": "feedback",
      "layer": "molecules",
      "file": "src/components/merach-ui/Result.tsx",
      "propsType": "MerachResultProps",
      "props": {
        "status": {
          "type": "MerachResultStatus",
          "required": false,
          "default": "info"
        },
        "title": {
          "type": "ReactNode",
          "required": false,
          "default": null,
          "description": "Main headline."
        },
        "subtitle": {
          "type": "ReactNode",
          "required": false,
          "default": null,
          "description": "Supporting line under the title (kept to a readable line length)."
        },
        "extra": {
          "type": "ReactNode",
          "required": false,
          "default": null,
          "description": "Action slot, usually Merach Buttons."
        },
        "children": {
          "type": "ReactNode",
          "required": false,
          "default": null,
          "description": "Detail summary rendered inside a 6px warm/neutral surface below the actions."
        },
        "className": {
          "type": "string",
          "required": false,
          "default": null,
          "description": "Extra classes for the component's styled element."
        },
        "style": {
          "type": "CSSProperties",
          "required": false,
          "default": null,
          "description": "Inline styles for the same element."
        }
      },
      "constraints": [
        "状态支持 success、error、warning、info、404。",
        "在 title 或 subtitle 中描述具体结果。"
      ],
      "example": {
        "imports": [
          "Result"
        ],
        "tsx": "<Result status=\\"success\\" title=\\"设备已绑定\\" />"
      }
    },
    {
      "name": "Skeleton",
      "category": "feedback",
      "layer": "molecules",
      "file": "src/components/merach-ui/Skeleton.tsx",
      "propsType": "MerachSkeletonProps",
      "props": {
        "rows": {
          "type": "number",
          "required": false,
          "default": 3,
          "description": "Text placeholder count, clamped to 0–1000."
        },
        "avatar": {
          "type": "boolean",
          "required": false,
          "default": false,
          "description": "Show a circular placeholder."
        },
        "title": {
          "type": "boolean",
          "required": false,
          "default": true,
          "description": "Show the heading placeholder."
        },
        "animated": {
          "type": "boolean",
          "required": false,
          "default": true,
          "description": "Enable the pulse when motion preferences permit it."
        },
        "loading": {
          "type": "boolean",
          "required": false,
          "default": true,
          "description": "Show placeholders. When false, render children."
        },
        "children": {
          "type": "ReactNode",
          "required": false,
          "default": null,
          "description": "Loaded content rendered when loading is false."
        },
        "className": {
          "type": "string",
          "required": false,
          "default": null,
          "description": "Extra classes for the loading placeholder container."
        },
        "style": {
          "type": "CSSProperties",
          "required": false,
          "default": null,
          "description": "Inline styles for the loading placeholder container."
        }
      },
      "constraints": [
        "Placeholder is replaced by children when loading is false",
        "Pulse respects reduced-motion preferences"
      ],
      "example": {
        "imports": [
          "Skeleton",
          "Card"
        ],
        "setup": "const loading = true;",
        "tsx": "<Skeleton loading={loading}><Card title=\\"训练计划\\" /></Skeleton>"
      }
    },
    {
      "name": "Empty",
      "category": "feedback",
      "layer": "molecules",
      "file": "src/components/merach-ui/Empty.tsx",
      "propsType": "MerachEmptyProps",
      "props": {
        "status": {
          "type": "MerachEmptyStatus",
          "required": false,
          "default": "default",
          "description": "Icon selection for missing data, search, network or error."
        },
        "title": {
          "type": "string",
          "required": false,
          "default": null,
          "description": "Short explanation of the empty state."
        },
        "description": {
          "type": "string",
          "required": false,
          "default": null,
          "description": "Optional supporting copy."
        },
        "action": {
          "type": "ReactNode",
          "required": false,
          "default": null,
          "description": "Action slot, typically a button or link."
        },
        "image": {
          "type": "ReactNode",
          "required": false,
          "default": null,
          "description": "Optional replacement for the decorative status icon."
        },
        "className": {
          "type": "string",
          "required": false,
          "default": null,
          "description": "Extra classes for the component’s styled element."
        },
        "style": {
          "type": "CSSProperties",
          "required": false,
          "default": null,
          "description": "Inline styles for the same element."
        }
      },
      "constraints": [
        "Pair the status icon with explanatory text and an optional action"
      ],
      "example": {
        "imports": [
          "Empty",
          "Button"
        ],
        "tsx": "<Empty status=\\"search\\" title=\\"没有搜索结果\\" action={<Button>清除筛选</Button>} />"
      }
    },
    {
      "name": "Menu",
      "category": "navigation",
      "layer": "organisms",
      "file": "src/components/merach-ui/Menu.tsx",
      "propsType": "MerachMenuProps",
      "props": {
        "mode": {
          "type": "MerachMenuMode",
          "required": false,
          "default": "vertical"
        },
        "items": {
          "type": "MerachMenuItem[]",
          "required": true,
          "default": null
        },
        "selectedKey": {
          "type": "string",
          "required": false,
          "default": null,
          "description": "Controlled selected key."
        },
        "defaultSelectedKey": {
          "type": "string",
          "required": false,
          "default": null
        },
        "onSelect": {
          "type": "(key: string, item: MerachMenuItem) => void",
          "required": false,
          "default": null
        },
        "openKeys": {
          "type": "string[]",
          "required": false,
          "default": null,
          "description": "Controlled open submenu keys."
        },
        "defaultOpenKeys": {
          "type": "string[]",
          "required": false,
          "default": []
        },
        "onOpenChange": {
          "type": "(openKeys: string[]) => void",
          "required": false,
          "default": null
        },
        "collapsed": {
          "type": "boolean",
          "required": false,
          "default": false,
          "description": "Vertical only: collapse to an icon rail."
        },
        "dark": {
          "type": "boolean",
          "required": false,
          "default": false,
          "description": "Midnight (#111111) navigation surface with an inverted active state."
        },
        "className": {
          "type": "string",
          "required": false,
          "default": null
        },
        "style": {
          "type": "CSSProperties",
          "required": false,
          "default": null
        }
      },
      "constraints": [
        "所有项使用唯一 key。disabled 禁用相应项。",
        "collapsed 仅用于垂直模式。"
      ],
      "example": {
        "imports": [
          "Menu"
        ],
        "tsx": "<Menu items={[{ key: \\"history\\", label: \\"训练记录\\" }]} defaultSelectedKey=\\"history\\" />"
      }
    },
    {
      "name": "PageHeader",
      "category": "layout",
      "layer": "organisms",
      "file": "src/components/merach-ui/PageHeader.tsx",
      "propsType": "MerachPageHeaderProps",
      "props": {
        "title": {
          "type": "ReactNode",
          "required": true,
          "default": null,
          "description": "Page title, rendered as an \`h1\`."
        },
        "subtitle": {
          "type": "ReactNode",
          "required": false,
          "default": null,
          "description": "One-line description under the title, capped at ~65 characters per line."
        },
        "onBack": {
          "type": "() => void",
          "required": false,
          "default": null,
          "description": "Renders a 4px back arrow button in front of the title."
        },
        "backLabel": {
          "type": "string",
          "required": false,
          "default": "Back",
          "description": "Accessible label for the back button."
        },
        "breadcrumb": {
          "type": "MerachBreadcrumbItem[]",
          "required": false,
          "default": null,
          "description": "Trail rendered above the title."
        },
        "tags": {
          "type": "ReactNode",
          "required": false,
          "default": null,
          "description": "Inline tags (e.g. \`<Tag>\` nodes) placed next to the title."
        },
        "extra": {
          "type": "ReactNode",
          "required": false,
          "default": null,
          "description": "Actions aligned to the trailing edge."
        },
        "footer": {
          "type": "ReactNode",
          "required": false,
          "default": null,
          "description": "Full-width row under a divider."
        },
        "children": {
          "type": "ReactNode",
          "required": false,
          "default": null,
          "description": "Content between the header row and the footer (e.g. tabs, stats)."
        },
        "bordered": {
          "type": "boolean",
          "required": false,
          "default": true,
          "description": "Bottom divider."
        },
        "className": {
          "type": "string",
          "required": false,
          "default": null
        },
        "style": {
          "type": "CSSProperties",
          "required": false,
          "default": null
        }
      },
      "constraints": [
        "title 渲染为 h1。传 onBack 时显示返回按钮，可用 backLabel 命名。"
      ],
      "example": {
        "imports": [
          "PageHeader"
        ],
        "tsx": "<PageHeader title=\\"设备管理\\" subtitle=\\"查看已绑定设备\\" />"
      }
    },
    {
      "name": "Form",
      "category": "forms",
      "layer": "organisms",
      "file": "src/components/merach-ui/Form.tsx",
      "propsType": "MerachFormProps",
      "props": {
        "layout": {
          "type": "MerachFormLayout",
          "required": false,
          "default": "vertical"
        },
        "labelWidth": {
          "type": "number",
          "required": false,
          "default": 96,
          "description": "Horizontal label column width in pixels."
        },
        "initialValues": {
          "type": "MerachFormValues",
          "required": false,
          "default": {},
          "description": "Initial values for the uncontrolled value store."
        },
        "onSubmit": {
          "type": "(values: MerachFormValues) => void",
          "required": false,
          "default": null,
          "description": "Fired with all values when every rule passes."
        },
        "onValidationFail": {
          "type": "(errors: MerachFormErrors, values: MerachFormValues) => void",
          "required": false,
          "default": null,
          "description": "Fired with failed fields (name → message) when validation blocks submission."
        },
        "onValuesChange": {
          "type": "(values: MerachFormValues, name: string) => void",
          "required": false,
          "default": null
        },
        "disabled": {
          "type": "boolean",
          "required": false,
          "default": false,
          "description": "Disables every field control."
        },
        "children": {
          "type": "ReactNode",
          "required": false,
          "default": null
        },
        "className": {
          "type": "string",
          "required": false,
          "default": null
        },
        "style": {
          "type": "CSSProperties",
          "required": false,
          "default": null
        }
      },
      "constraints": [
        "initialValues 只在挂载时应用。每个字段使用唯一 name。",
        "校验通过后才调用 onSubmit。通过 FormItem render prop 绑定字段。"
      ],
      "example": {
        "imports": [
          "Form",
          "FormItem",
          "Button"
        ],
        "tsx": "<Form onSubmit={(values) => console.log(values)}><FormItem name=\\"serial\\" label=\\"序列号\\" required>{(field) => <input {...fieldInput(field)} />}</FormItem><Button type=\\"submit\\">保存</Button></Form>",
        "typeImports": [
          "MerachFormField"
        ],
        "setup": "const fieldInput = (field: MerachFormField) => ({ id: field.id, name: field.name, disabled: field.disabled, value: String(field.value ?? \\"\\"), onChange: (event: React.ChangeEvent<HTMLInputElement>) => field.onChange(event.target.value), onBlur: field.onBlur, \\"aria-invalid\\": field[\\"aria-invalid\\"], \\"aria-describedby\\": field[\\"aria-describedby\\"], \\"aria-required\\": field[\\"aria-required\\"] });"
      }
    },
    {
      "name": "FormItem",
      "category": "forms",
      "layer": "organisms",
      "file": "src/components/merach-ui/Form.tsx",
      "propsType": "MerachFormItemProps",
      "props": {
        "name": {
          "type": "string",
          "required": false,
          "default": null,
          "description": "Field name inside the form value store."
        },
        "label": {
          "type": "ReactNode",
          "required": false,
          "default": null
        },
        "required": {
          "type": "boolean",
          "required": false,
          "default": null,
          "defaultExpression": "Derived from the required rules when omitted.",
          "description": "Adds a required rule and the asterisk. Implied by any rule with \`required\`."
        },
        "rules": {
          "type": "MerachFormRule[]",
          "required": false,
          "default": null
        },
        "helperText": {
          "type": "ReactNode",
          "required": false,
          "default": null
        },
        "error": {
          "type": "string | false",
          "required": false,
          "default": null,
          "description": "Controlled error message; \`false\` hides the validated error."
        },
        "children": {
          "type": "ReactNode | ((field: MerachFormField) => ReactNode)",
          "required": false,
          "default": null,
          "description": "A control node, or a render prop receiving the field bindings."
        },
        "className": {
          "type": "string",
          "required": false,
          "default": null
        },
        "style": {
          "type": "CSSProperties",
          "required": false,
          "default": null
        }
      },
      "constraints": [
        "放在 Form 内使用。render prop 提供 id、值、回调和 ARIA 属性。",
        "error={false} 隐藏当前校验错误。"
      ],
      "example": {
        "imports": [
          "FormItem",
          "Form"
        ],
        "tsx": "<Form><FormItem name=\\"serial\\" label=\\"序列号\\" required>{(field) => <input {...fieldInput(field)} />}</FormItem></Form>",
        "typeImports": [
          "MerachFormField"
        ],
        "setup": "const fieldInput = (field: MerachFormField) => ({ id: field.id, name: field.name, disabled: field.disabled, value: String(field.value ?? \\"\\"), onChange: (event: React.ChangeEvent<HTMLInputElement>) => field.onChange(event.target.value), onBlur: field.onBlur, \\"aria-invalid\\": field[\\"aria-invalid\\"], \\"aria-describedby\\": field[\\"aria-describedby\\"], \\"aria-required\\": field[\\"aria-required\\"] });"
      }
    },
    {
      "name": "Transfer",
      "category": "forms",
      "layer": "organisms",
      "file": "src/components/merach-ui/Transfer.tsx",
      "propsType": "MerachTransferProps",
      "props": {
        "dataSource": {
          "type": "MerachTransferItem[]",
          "required": false,
          "default": [],
          "description": "Full option set; each side is derived from \`targetKeys\`."
        },
        "targetKeys": {
          "type": "string[]",
          "required": false,
          "default": null,
          "description": "Controlled keys that live on the right-hand (target) panel."
        },
        "defaultTargetKeys": {
          "type": "string[]",
          "required": false,
          "default": []
        },
        "onChange": {
          "type": "(nextTargetKeys: string[]) => void",
          "required": false,
          "default": null,
          "description": "Fired after items are moved between panels."
        },
        "titles": {
          "type": "[string, string]",
          "required": false,
          "default": [
            "待选列表",
            "已选列表"
          ],
          "description": "\`[sourceTitle, targetTitle]\`"
        },
        "searchable": {
          "type": "boolean",
          "required": false,
          "default": true,
          "description": "Renders a search field in each panel header."
        },
        "disabled": {
          "type": "boolean",
          "required": false,
          "default": false
        },
        "className": {
          "type": "string",
          "required": false,
          "default": null,
          "description": "Extra classes for the component's styled element."
        },
        "style": {
          "type": "CSSProperties",
          "required": false,
          "default": null,
          "description": "Inline styles for the same element."
        }
      },
      "constraints": [
        "每项 key 唯一。禁用项不可移动。",
        "受控模式通过 targetKeys 和 onChange 同步目标列表。"
      ],
      "example": {
        "imports": [
          "Transfer"
        ],
        "tsx": "<Transfer dataSource={[{ key: \\"run\\", label: \\"跑步\\" }]} />"
      }
    },
    {
      "name": "Card",
      "category": "content",
      "layer": "organisms",
      "file": "src/components/merach-ui/Card.tsx",
      "propsType": "MerachCardProps",
      "props": {
        "title": {
          "type": "ReactNode",
          "required": false,
          "default": null,
          "description": "Heading in the card header."
        },
        "subtitle": {
          "type": "ReactNode",
          "required": false,
          "default": null,
          "description": "Supporting content under the heading."
        },
        "extra": {
          "type": "ReactNode",
          "required": false,
          "default": null,
          "description": "Right-side header accessory."
        },
        "footer": {
          "type": "ReactNode",
          "required": false,
          "default": null,
          "description": "Content in the separate footer."
        },
        "padded": {
          "type": "boolean",
          "required": false,
          "default": true,
          "description": "Apply 20px body padding and 20px vertical padding to the header and footer."
        },
        "surface": {
          "type": "MerachCardSurface",
          "required": false,
          "default": "white",
          "description": "White, warm or neutral surface token. The token follows the theme."
        },
        "hoverable": {
          "type": "boolean",
          "required": false,
          "default": false,
          "description": "Enable the homepage hover lift and elevation."
        },
        "children": {
          "type": "ReactNode",
          "required": false,
          "default": null,
          "description": "Card body content."
        },
        "onClick": {
          "type": "() => void",
          "required": false,
          "default": null,
          "description": "Optional action for clicking or keyboard-activating the card."
        },
        "ariaLabel": {
          "type": "string",
          "required": false,
          "default": null,
          "defaultExpression": "text title, falling back to 查看卡片",
          "description": "Accessible name for the card action when it is clickable."
        },
        "className": {
          "type": "string",
          "required": false,
          "default": null,
          "description": "Extra classes for the component’s styled element."
        },
        "style": {
          "type": "CSSProperties",
          "required": false,
          "default": null,
          "description": "Inline styles for the same element."
        }
      },
      "constraints": [
        "6px panel radius",
        "Hover elevation uses --merach-shadow-card-hover with a 3px lift when motion is allowed"
      ],
      "example": {
        "imports": [
          "Card",
          "Button"
        ],
        "tsx": "<Card title=\\"训练计划\\" footer={<Button>继续训练</Button>}>查看本周进度</Card>"
      }
    },
    {
      "name": "Table",
      "category": "data-display",
      "layer": "organisms",
      "file": "src/components/merach-ui/Table.tsx",
      "propsType": "MerachTableProps",
      "typeParameters": "T extends Record<string, unknown>",
      "props": {
        "columns": {
          "type": "Array<MerachTableColumn<T>>",
          "required": true,
          "default": null
        },
        "dataSource": {
          "type": "T[]",
          "required": true,
          "default": null
        },
        "rowKey": {
          "type": "keyof T | ((record: T) => string)",
          "required": true,
          "default": null,
          "description": "Field or getter that yields a unique key per row."
        },
        "striped": {
          "type": "boolean",
          "required": false,
          "default": false
        },
        "bordered": {
          "type": "boolean",
          "required": false,
          "default": false,
          "description": "Outer border plus vertical cell dividers."
        },
        "compact": {
          "type": "boolean",
          "required": false,
          "default": false,
          "description": "Tighter cell padding."
        },
        "selectable": {
          "type": "boolean",
          "required": false,
          "default": false,
          "description": "Leading checkbox column with select-all."
        },
        "selectedRowKeys": {
          "type": "string[]",
          "required": false,
          "default": null,
          "defaultExpression": "Uncontrolled selection starts with an empty array.",
          "description": "Controlled selection (requires \`selectable\`)."
        },
        "onSelectionChange": {
          "type": "(keys: string[]) => void",
          "required": false,
          "default": null
        },
        "loading": {
          "type": "boolean",
          "required": false,
          "default": false,
          "description": "Spinner overlay over the body."
        },
        "emptyText": {
          "type": "ReactNode",
          "required": false,
          "default": "暂无数据"
        },
        "className": {
          "type": "string",
          "required": false,
          "default": null,
          "description": "Extra classes for the component's styled element."
        },
        "style": {
          "type": "CSSProperties",
          "required": false,
          "default": null,
          "description": "Inline styles for the same element."
        }
      },
      "constraints": [
        "为列和行提供稳定唯一键。dataIndex 默认为 column.key。",
        "选择只影响当前表中可见的行键，保留传入的其他已选键。"
      ],
      "example": {
        "imports": [
          "Table"
        ],
        "tsx": "<Table rowKey=\\"id\\" columns={[{ key: \\"name\\", title: \\"设备\\", sortable: true }]} dataSource={[{ id: \\"q1s\\", name: \\"Q1S\\" }]} />"
      }
    },
    {
      "name": "List",
      "category": "content",
      "layer": "organisms",
      "file": "src/components/merach-ui/List.tsx",
      "propsType": "MerachListProps",
      "props": {
        "items": {
          "type": "MerachListItem[]",
          "required": false,
          "default": null,
          "description": "Structured rows; omit to supply custom \`children\` instead."
        },
        "header": {
          "type": "ReactNode",
          "required": false,
          "default": null
        },
        "footer": {
          "type": "ReactNode",
          "required": false,
          "default": null
        },
        "bordered": {
          "type": "boolean",
          "required": false,
          "default": true
        },
        "split": {
          "type": "boolean",
          "required": false,
          "default": true,
          "description": "Dividers between rows."
        },
        "size": {
          "type": "MerachListSize",
          "required": false,
          "default": "md"
        },
        "emptyText": {
          "type": "ReactNode",
          "required": false,
          "default": "暂无数据"
        },
        "children": {
          "type": "ReactNode",
          "required": false,
          "default": null,
          "description": "Custom row content; takes precedence over \`items\`."
        },
        "className": {
          "type": "string",
          "required": false,
          "default": null,
          "description": "Extra classes for the component's styled element."
        },
        "style": {
          "type": "CSSProperties",
          "required": false,
          "default": null,
          "description": "Inline styles for the same element."
        }
      },
      "constraints": [
        "children 优先于 items。为结构化行提供唯一 key。",
        "带行点击操作时，额外操作可独立放在 extra。"
      ],
      "example": {
        "imports": [
          "List"
        ],
        "tsx": "<List items={[{ key: \\"w60\\", title: \\"W60 划船机\\" }]} />"
      }
    },
    {
      "name": "Descriptions",
      "category": "data-display",
      "layer": "organisms",
      "file": "src/components/merach-ui/Descriptions.tsx",
      "propsType": "MerachDescriptionsProps",
      "props": {
        "title": {
          "type": "ReactNode",
          "required": false,
          "default": null,
          "description": "Heading rendered above the grid."
        },
        "extra": {
          "type": "ReactNode",
          "required": false,
          "default": null,
          "description": "Actions rendered at the right edge of the header."
        },
        "items": {
          "type": "MerachDescriptionItem[]",
          "required": true,
          "default": null
        },
        "columns": {
          "type": "MerachDescriptionsColumns",
          "required": false,
          "default": 2
        },
        "bordered": {
          "type": "boolean",
          "required": false,
          "default": true,
          "description": "6px outer border, 1px cell dividers and tinted label cells."
        },
        "layout": {
          "type": "MerachDescriptionsLayout",
          "required": false,
          "default": "horizontal"
        },
        "size": {
          "type": "MerachDescriptionsSize",
          "required": false,
          "default": "md"
        },
        "className": {
          "type": "string",
          "required": false,
          "default": null,
          "description": "Extra classes for the component's styled element."
        },
        "style": {
          "type": "CSSProperties",
          "required": false,
          "default": null,
          "description": "Inline styles for the same element."
        }
      },
      "constraints": [
        "支持 1–3 列。span 截断为整数并限制在列数范围内。"
      ],
      "example": {
        "imports": [
          "Descriptions"
        ],
        "tsx": "<Descriptions items={[{ label: \\"阻力\\", value: \\"32 档\\" }]} />"
      }
    },
    {
      "name": "Collapse",
      "category": "content",
      "layer": "organisms",
      "file": "src/components/merach-ui/Collapse.tsx",
      "propsType": "MerachCollapseProps",
      "props": {
        "items": {
          "type": "MerachCollapseItem[]",
          "required": true,
          "default": null,
          "description": "Panels identified by unique keys."
        },
        "accordion": {
          "type": "boolean",
          "required": false,
          "default": false,
          "description": "Limit visible open content to one panel."
        },
        "defaultActiveKeys": {
          "type": "string[]",
          "required": false,
          "default": [],
          "description": "Initial uncontrolled open-panel keys."
        },
        "activeKeys": {
          "type": "string[]",
          "required": false,
          "default": null,
          "description": "Controlled array of open-panel keys."
        },
        "onChange": {
          "type": "(keys: string[]) => void",
          "required": false,
          "default": null,
          "description": "Receives the open-panel keys after a toggle."
        },
        "className": {
          "type": "string",
          "required": false,
          "default": null,
          "description": "Extra classes for the component’s styled element."
        },
        "style": {
          "type": "CSSProperties",
          "required": false,
          "default": null,
          "description": "Inline styles for the same element."
        }
      },
      "constraints": [
        "Use unique keys; accordion limits open panels to one"
      ],
      "example": {
        "imports": [
          "Collapse"
        ],
        "tsx": "<Collapse accordion items={[{ key: \\"delivery\\", title: \\"配送\\", content: \\"查看配送范围\\" }]} />"
      }
    },
    {
      "name": "Comment",
      "category": "content",
      "layer": "organisms",
      "file": "src/components/merach-ui/Comment.tsx",
      "propsType": "MerachCommentProps",
      "props": {
        "author": {
          "type": "ReactNode",
          "required": true,
          "default": null
        },
        "avatar": {
          "type": "ReactNode",
          "required": false,
          "default": null,
          "description": "Image URL (rendered through \`Avatar\`) or a custom node."
        },
        "datetime": {
          "type": "ReactNode",
          "required": false,
          "default": null,
          "description": "Date or time; rendered with tabular numerals."
        },
        "content": {
          "type": "ReactNode",
          "required": false,
          "default": null
        },
        "rating": {
          "type": "number",
          "required": false,
          "default": null,
          "description": "Star rating shown read-only (0–5)."
        },
        "badge": {
          "type": "ReactNode",
          "required": false,
          "default": null,
          "description": "Verification label, e.g. \`已购认证\`."
        },
        "likes": {
          "type": "number",
          "required": false,
          "default": null
        },
        "liked": {
          "type": "boolean",
          "required": false,
          "default": false
        },
        "onLike": {
          "type": "() => void",
          "required": false,
          "default": null
        },
        "onReply": {
          "type": "() => void",
          "required": false,
          "default": null
        },
        "actions": {
          "type": "ReactNode",
          "required": false,
          "default": null,
          "description": "Extra action nodes appended after like / reply."
        },
        "children": {
          "type": "ReactNode",
          "required": false,
          "default": null,
          "description": "Nested replies, indented behind a left rail."
        },
        "className": {
          "type": "string",
          "required": false,
          "default": null,
          "description": "Extra classes for the component's styled element."
        },
        "style": {
          "type": "CSSProperties",
          "required": false,
          "default": null,
          "description": "Inline styles for the same element."
        }
      },
      "constraints": [
        "rating 用于 0–5 分的只读评分。liked 由调用方更新。",
        "avatar 字符串视为图片 URL。"
      ],
      "example": {
        "imports": [
          "Comment"
        ],
        "tsx": "<Comment author=\\"Merach 用户\\" content=\\"阻力调节方便。\\" rating={4.5} />"
      }
    },
    {
      "name": "Carousel",
      "category": "content",
      "layer": "organisms",
      "file": "src/components/merach-ui/Carousel.tsx",
      "propsType": "MerachCarouselProps",
      "props": {
        "items": {
          "type": "MerachCarouselItem[]",
          "required": true,
          "default": null
        },
        "activeIndex": {
          "type": "number",
          "required": false,
          "default": null
        },
        "defaultIndex": {
          "type": "number",
          "required": false,
          "default": 0
        },
        "onChange": {
          "type": "(index: number) => void",
          "required": false,
          "default": null
        },
        "autoplay": {
          "type": "boolean | number",
          "required": false,
          "default": false,
          "description": "\`true\` advances every 4000ms; a number sets the interval in ms. Pauses while the stage is hovered or focused."
        },
        "showArrows": {
          "type": "boolean",
          "required": false,
          "default": true
        },
        "showDots": {
          "type": "boolean",
          "required": false,
          "default": true
        },
        "aspectRatio": {
          "type": "string",
          "required": false,
          "default": null,
          "description": "CSS \`aspect-ratio\` of the stage, e.g. \`\\"16/9\\"\`."
        },
        "loop": {
          "type": "boolean",
          "required": false,
          "default": true,
          "description": "Wrap around at the ends."
        },
        "ariaLabel": {
          "type": "string",
          "required": false,
          "default": "轮播"
        },
        "className": {
          "type": "string",
          "required": false,
          "default": null,
          "description": "Extra classes for the component's styled element."
        },
        "style": {
          "type": "CSSProperties",
          "required": false,
          "default": null,
          "description": "Inline styles for the same element."
        }
      },
      "constraints": [
        "使用稳定的幻灯片 key。activeIndex 从 0 开始。",
        "自动播放在悬停或焦点位于轮播内时暂停。"
      ],
      "example": {
        "imports": [
          "Carousel"
        ],
        "tsx": "<Carousel items={[{ key: \\"indoor\\", content: <div>室内训练</div> }, { key: \\"recovery\\", content: <div>运动恢复</div> }]} />"
      }
    },
    {
      "name": "Timeline",
      "category": "data-display",
      "layer": "organisms",
      "file": "src/components/merach-ui/Timeline.tsx",
      "propsType": "MerachTimelineProps",
      "props": {
        "items": {
          "type": "MerachTimelineItem[]",
          "required": true,
          "default": null
        },
        "mode": {
          "type": "MerachTimelineMode",
          "required": false,
          "default": "left"
        },
        "pending": {
          "type": "boolean",
          "required": false,
          "default": false,
          "description": "Append an in-progress node with a pulsing dot after the last item."
        },
        "className": {
          "type": "string",
          "required": false,
          "default": null,
          "description": "Extra classes for the component's styled element."
        },
        "style": {
          "type": "CSSProperties",
          "required": false,
          "default": null,
          "description": "Inline styles for the same element."
        }
      },
      "constraints": [
        "pending 在末尾追加进行中节点。为动态条目提供稳定 key。"
      ],
      "example": {
        "imports": [
          "Timeline"
        ],
        "tsx": "<Timeline items={[{ key: \\"start\\", title: \\"开始训练\\", timestamp: \\"06:30\\", tone: \\"brand\\" }]} />"
      }
    },
    {
      "name": "Tree",
      "category": "data-display",
      "layer": "organisms",
      "file": "src/components/merach-ui/Tree.tsx",
      "propsType": "MerachTreeProps",
      "props": {
        "nodes": {
          "type": "MerachTreeNode[]",
          "required": true,
          "default": null
        },
        "selectedKeys": {
          "type": "string[]",
          "required": false,
          "default": null
        },
        "defaultSelectedKeys": {
          "type": "string[]",
          "required": false,
          "default": []
        },
        "onSelect": {
          "type": "(keys: string[], node: MerachTreeNode) => void",
          "required": false,
          "default": null
        },
        "checkable": {
          "type": "boolean",
          "required": false,
          "default": false,
          "description": "Show checkboxes linked across parent/child levels."
        },
        "checkedKeys": {
          "type": "string[]",
          "required": false,
          "default": null
        },
        "defaultCheckedKeys": {
          "type": "string[]",
          "required": false,
          "default": []
        },
        "onCheck": {
          "type": "(keys: string[], info: MerachTreeCheckInfo) => void",
          "required": false,
          "default": null
        },
        "expandedKeys": {
          "type": "string[]",
          "required": false,
          "default": null
        },
        "defaultExpandedKeys": {
          "type": "string[]",
          "required": false,
          "default": []
        },
        "defaultExpandAll": {
          "type": "boolean",
          "required": false,
          "default": false
        },
        "onExpand": {
          "type": "(keys: string[]) => void",
          "required": false,
          "default": null
        },
        "showLine": {
          "type": "boolean",
          "required": false,
          "default": false,
          "description": "Draw guide lines and leaf dots."
        },
        "ariaLabel": {
          "type": "string",
          "required": false,
          "default": "树形列表"
        },
        "className": {
          "type": "string",
          "required": false,
          "default": null,
          "description": "Extra classes for the component's styled element."
        },
        "style": {
          "type": "CSSProperties",
          "required": false,
          "default": null,
          "description": "Inline styles for the same element."
        }
      },
      "constraints": [
        "节点 key 全树唯一。禁用分支保留已有勾选状态。",
        "方向键在可见节点间移动，Enter 选择，Space 勾选或选择。"
      ],
      "example": {
        "imports": [
          "Tree"
        ],
        "tsx": "<Tree nodes={[{ key: \\"equipment\\", title: \\"设备\\", children: [{ key: \\"bike\\", title: \\"健身车\\" }] }]} checkable />"
      }
    },
    {
      "name": "Calendar",
      "category": "data-display",
      "layer": "organisms",
      "file": "src/components/merach-ui/Calendar.tsx",
      "propsType": "MerachCalendarProps",
      "props": {
        "value": {
          "type": "string",
          "required": false,
          "default": null,
          "description": "Selected day in \`YYYY-MM-DD\` format."
        },
        "defaultValue": {
          "type": "string",
          "required": false,
          "default": null
        },
        "onChange": {
          "type": "(date: string) => void",
          "required": false,
          "default": null
        },
        "events": {
          "type": "MerachCalendarEvent[]",
          "required": false,
          "default": []
        },
        "compact": {
          "type": "boolean",
          "required": false,
          "default": false,
          "description": "Compact cells with event dots instead of pills."
        },
        "onMonthChange": {
          "type": "(month: string) => void",
          "required": false,
          "default": null,
          "description": "Fired when the viewed month changes; argument is \`YYYY-MM\`."
        },
        "ariaLabel": {
          "type": "string",
          "required": false,
          "default": "日历"
        },
        "className": {
          "type": "string",
          "required": false,
          "default": null,
          "description": "Extra classes for the component's styled element."
        },
        "style": {
          "type": "CSSProperties",
          "required": false,
          "default": null,
          "description": "Inline styles for the same element."
        }
      },
      "constraints": [
        "日期使用本地日历 YYYY-MM-DD；onMonthChange 返回 YYYY-MM。",
        "同日显示最多两个标签，紧凑模式最多三个点。"
      ],
      "example": {
        "imports": [
          "Calendar"
        ],
        "tsx": "<Calendar defaultValue=\\"2026-12-01\\" events={[{ date: \\"2026-12-01\\", title: \\"有氧训练\\", tone: \\"success\\" }]} />"
      }
    },
    {
      "name": "ProductCard",
      "category": "commerce",
      "layer": "organisms",
      "file": "src/components/merach-ui/ProductCard.tsx",
      "propsType": "MerachProductCardProps",
      "props": {
        "title": {
          "type": "string",
          "required": true,
          "default": null,
          "description": "Product name."
        },
        "subtitle": {
          "type": "string",
          "required": false,
          "default": null,
          "description": "Short product description."
        },
        "badge": {
          "type": "MerachProductBadge",
          "required": false,
          "default": null,
          "description": "Optional corner badge."
        },
        "image": {
          "type": "ReactNode",
          "required": false,
          "default": null,
          "description": "Product media slot. A decorative placeholder appears if omitted."
        },
        "price": {
          "type": "number",
          "required": true,
          "default": null,
          "description": "Current numeric price."
        },
        "originalPrice": {
          "type": "number",
          "required": false,
          "default": null,
          "description": "Optional original price."
        },
        "symbol": {
          "type": "string",
          "required": false,
          "default": "¥",
          "description": "Currency symbol passed to Price."
        },
        "rating": {
          "type": "number",
          "required": false,
          "default": null,
          "description": "Optional rating, clamped to 0–5."
        },
        "reviews": {
          "type": "number",
          "required": false,
          "default": null,
          "description": "Optional non-negative review count displayed with the rating."
        },
        "metrics": {
          "type": "MerachProductMetric[]",
          "required": false,
          "default": [],
          "description": "Product stat rows with optional progress bars."
        },
        "buyText": {
          "type": "string",
          "required": false,
          "default": "加入购物车",
          "description": "Primary action label."
        },
        "detailText": {
          "type": "string",
          "required": false,
          "default": "查看详情",
          "description": "Secondary action label."
        },
        "onBuy": {
          "type": "() => void",
          "required": false,
          "default": null,
          "description": "Called on primary action. The action is hidden when omitted."
        },
        "onDetail": {
          "type": "() => void",
          "required": false,
          "default": null,
          "description": "Called on secondary action. The action is hidden when omitted."
        },
        "className": {
          "type": "string",
          "required": false,
          "default": null,
          "description": "Extra classes for the component’s styled element."
        },
        "style": {
          "type": "CSSProperties",
          "required": false,
          "default": null,
          "description": "Inline styles for the same element."
        },
        "variant": {
          "type": "'default' | 'compact'",
          "required": false,
          "default": "default",
          "description": "Use MerachProductStripProps for a single-action recommendation. Omit for the existing price card (MerachProductCardProps)."
        }
      },
      "constraints": [
        "6px card, 4px media and actions, shared hover elevation",
        "Compose richer configurations with Price, Rate, Tag and Progress",
        "Without variant, MerachProductCardProps requires price and all original behavior is preserved.",
        "With variant=\\"compact\\", use MerachProductStripProps. Only title and onDetail are required in addition to variant. Do not pass price, metrics, cart, badges or shadow. Only the outline and detail text change on hover."
      ],
      "example": {
        "imports": [
          "ProductCard"
        ],
        "tsx": "<ProductCard title=\\"Merach Q1S 健身车\\" price={399} symbol=\\"$\\" onDetail={() => {}} />"
      },
      "variantProps": {
        "default": "MerachProductCardProps",
        "compact": "MerachProductStripProps"
      },
      "homepageExample": {
        "imports": [
          "ProductCard"
        ],
        "tsx": "<ProductCard variant=\\"compact\\" title=\\"T12\\" detailText=\\"Learn More\\" onDetail={() => {}} />"
      }
    },
    {
      "name": "CarouselControls",
      "category": "navigation",
      "layer": "molecules",
      "file": "src/components/merach-ui/CarouselControls.tsx",
      "propsType": "MerachCarouselControlsProps",
      "props": {
        "count": {
          "type": "number",
          "required": true,
          "default": null,
          "description": "Number of pages. Renders nothing below 2."
        },
        "activeIndex": {
          "type": "number",
          "required": true,
          "default": null,
          "description": "Selected page (zero-based)."
        },
        "onChange": {
          "type": "(index: number) => void",
          "required": true,
          "default": null,
          "description": "Request page by index."
        },
        "ariaLabel": {
          "type": "string",
          "required": true,
          "default": null,
          "description": "Accessible name for the region or group."
        },
        "variant": {
          "type": "'standard' | 'hero'",
          "required": false,
          "default": "standard",
          "description": "Dot style."
        },
        "showArrows": {
          "type": "boolean",
          "required": false,
          "default": null,
          "description": "Defaults to desktop arrows on standard pagers. Pass true or false to override.",
          "defaultExpression": "variant !== 'hero' && !phone"
        },
        "loop": {
          "type": "boolean",
          "required": false,
          "default": true,
          "description": "Wrap at both ends."
        },
        "labels": {
          "type": "string[]",
          "required": false,
          "default": null,
          "description": "Optional accessible names for each page."
        },
        "previousLabel": {
          "type": "string",
          "required": false,
          "default": "Previous",
          "description": "Previous action."
        },
        "nextLabel": {
          "type": "string",
          "required": false,
          "default": "Next",
          "description": "Next action."
        },
        "className": {
          "type": "string",
          "required": false,
          "default": null,
          "description": "Extra classes for the component's styled element."
        },
        "style": {
          "type": "CSSProperties",
          "required": false,
          "default": null,
          "description": "Inline styles for the same element."
        }
      },
      "constraints": [
        "40px square feedback, 44px hit area, 24px icon. Hover #E9EDF0, active #14C3FF, focus #0077A8 inset.",
        "Page buttons support ArrowLeft, ArrowRight, Home and End. Set showArrows={false} for dots only.",
        "Standard pagers automatically hide arrows on phones. Hero pagers use dots. Override with showArrows."
      ],
      "example": {
        "imports": [
          "CarouselControls"
        ],
        "reactImports": [
          "useState"
        ],
        "setup": "const [page, setPage] = useState(0);",
        "tsx": "<CarouselControls count={3} activeIndex={page} onChange={setPage} ariaLabel=\\"Scenes\\" />"
      }
    },
    {
      "name": "CardRail",
      "category": "navigation",
      "layer": "organisms",
      "file": "src/components/merach-ui/CardRail.tsx",
      "propsType": "MerachCardRailProps",
      "props": {
        "layout": {
          "type": "MerachRailLayout",
          "required": true,
          "default": null,
          "description": "Responsive grid and pagination behavior."
        },
        "ariaLabel": {
          "type": "string",
          "required": true,
          "default": null,
          "description": "Accessible name for the region or group."
        },
        "children": {
          "type": "ReactNode",
          "required": true,
          "default": null,
          "description": "One keyed element per card."
        },
        "onPageChange": {
          "type": "(index: number) => void",
          "required": false,
          "default": null,
          "description": "Receives a zero-based page index."
        },
        "className": {
          "type": "string",
          "required": false,
          "default": null,
          "description": "Extra classes for the component's styled element."
        },
        "style": {
          "type": "CSSProperties",
          "required": false,
          "default": null,
          "description": "Inline styles for the same element."
        }
      },
      "constraints": [
        "Use within .mv3-wrap except for full-width discount. Change the React key on filter changes to reset scroll. Phone benefits group three per page. Desktop scene and discount rotate."
      ],
      "example": {
        "imports": [
          "CardRail",
          "FeatureCard"
        ],
        "tsx": "<div className=\\"mv3-wrap\\"><CardRail layout=\\"category\\" ariaLabel=\\"Catalog\\">{[\\"Bike\\", \\"Rower\\", \\"Pad\\"].map(title => <FeatureCard key={title} variant=\\"category\\" title={title} src={title + \\".png\\"} onClick={() => {}} />)}</CardRail></div>"
      }
    },
    {
      "name": "MediaBanner",
      "category": "content",
      "layer": "organisms",
      "file": "src/components/merach-ui/MediaBanner.tsx",
      "propsType": "MerachMediaBannerProps",
      "props": {
        "slides": {
          "type": "MerachBannerSlide[]",
          "required": true,
          "default": null,
          "description": "Artwork and text per slide."
        },
        "ariaLabel": {
          "type": "string",
          "required": true,
          "default": null,
          "description": "Accessible name for the region or group."
        },
        "variant": {
          "type": "'hero' | 'brand'",
          "required": false,
          "default": "hero",
          "description": "Hero renders h1, brand renders h2."
        },
        "activeIndex": {
          "type": "number",
          "required": false,
          "default": null,
          "description": "Controlled zero-based slide index."
        },
        "defaultIndex": {
          "type": "number",
          "required": false,
          "default": 0,
          "description": "Initial index."
        },
        "onChange": {
          "type": "(index: number) => void",
          "required": false,
          "default": null,
          "description": "Slide selection callback."
        },
        "actions": {
          "type": "(slide: MerachBannerSlide, phone: boolean) => ReactNode",
          "required": false,
          "default": null,
          "description": "Return actions in visual and keyboard order."
        },
        "className": {
          "type": "string",
          "required": false,
          "default": null,
          "description": "Extra classes for the component's styled element."
        },
        "style": {
          "type": "CSSProperties",
          "required": false,
          "default": null,
          "description": "Inline styles for the same element."
        }
      },
      "constraints": [
        "Use one hero per page. Keep brand content at heading level 2."
      ],
      "example": {
        "imports": [
          "MediaBanner",
          "Button"
        ],
        "tsx": "<MediaBanner ariaLabel=\\"Featured\\" slides={[{ key: \\"gym\\", title: \\"Home Gym\\", src: \\"gym.jpg\\", alt: \\"Gym\\" }]} actions={(_, phone) => <Button preset=\\"hero\\" variant=\\"brand\\">{phone ? \\"Shop Now\\" : \\"Learn More\\"}</Button>} />"
      }
    },
    {
      "name": "AwardStrip",
      "category": "content",
      "layer": "organisms",
      "file": "src/components/merach-ui/AwardStrip.tsx",
      "propsType": "MerachAwardStripProps",
      "props": {
        "items": {
          "type": "MerachAwardItem[]",
          "required": true,
          "default": null,
          "description": "One group, no repeated items required."
        },
        "ariaLabel": {
          "type": "string",
          "required": true,
          "default": null,
          "description": "Accessible name for the region or group."
        },
        "duration": {
          "type": "number",
          "required": false,
          "default": 28,
          "description": "Seconds per group. Zero disables animation."
        },
        "className": {
          "type": "string",
          "required": false,
          "default": null,
          "description": "Extra classes for the component's styled element."
        },
        "style": {
          "type": "CSSProperties",
          "required": false,
          "default": null,
          "description": "Inline styles for the same element."
        }
      },
      "constraints": [
        "Pauses on pointer hover, focus or press. Reduced motion disables looping. Clones are inert."
      ],
      "example": {
        "imports": [
          "AwardStrip"
        ],
        "tsx": "<AwardStrip ariaLabel=\\"Recognition\\" items={[{ key: \\"idea\\", label: \\"IDEA Award\\", icon: <img src=\\"idea.svg\\" alt=\\"\\" /> }]} />"
      }
    },
    {
      "name": "FeatureCard",
      "category": "content",
      "layer": "organisms",
      "file": "src/components/merach-ui/FeatureCard.tsx",
      "propsType": "MerachFeatureCardProps",
      "props": {
        "variant": {
          "type": "MerachFeatureCardVariant",
          "required": true,
          "default": null,
          "description": "Select the layout and interaction of the card."
        },
        "title": {
          "type": "string",
          "required": true,
          "default": null,
          "description": "Visible card heading."
        },
        "src": {
          "type": "string",
          "required": true,
          "default": null,
          "description": "Image URL supplied by the caller."
        },
        "alt": {
          "type": "string",
          "required": false,
          "default": "",
          "description": "Alternate text, empty for a decorative image."
        },
        "description": {
          "type": "ReactNode",
          "required": false,
          "default": null,
          "description": "Optional non-interactive copy for guide or scene."
        },
        "actionText": {
          "type": "string",
          "required": false,
          "default": null,
          "description": "Visible scene button text.",
          "defaultExpression": "title"
        },
        "ariaLabel": {
          "type": "string",
          "required": false,
          "default": null,
          "description": "Accessible action name. Include the visible label.",
          "defaultExpression": "variant === 'scene' ? (actionText ?? title) : title"
        },
        "onClick": {
          "type": "() => void",
          "required": true,
          "default": null,
          "description": "Action invoked by keyboard, touch or mouse."
        },
        "className": {
          "type": "string",
          "required": false,
          "default": null,
          "description": "Extra classes for the component’s styled element."
        },
        "style": {
          "type": "CSSProperties",
          "required": false,
          "default": null,
          "description": "Inline styles for the same element."
        }
      },
      "constraints": [
        "Category enlarges only its image, discount highlights the centered chevron, guide changes only the chevron color.",
        "Scene uses the inset Button preset with a 4px radius. All other variants expose one full-card action."
      ],
      "example": {
        "imports": [
          "FeatureCard"
        ],
        "tsx": "<FeatureCard variant=\\"scene\\" title=\\"Home studio\\" src=\\"scene.jpg\\" description=\\"A quiet workout space.\\" actionText=\\"Learn More\\" onClick={() => {}} />"
      }
    },
    {
      "name": "BenefitCard",
      "category": "content",
      "layer": "organisms",
      "file": "src/components/merach-ui/BenefitCard.tsx",
      "propsType": "MerachBenefitCardProps",
      "props": {
        "icon": {
          "type": "ReactNode",
          "required": true,
          "default": null,
          "description": "Decorative picture or currentColor icon."
        },
        "title": {
          "type": "string",
          "required": true,
          "default": null,
          "description": "Visible card heading."
        },
        "description": {
          "type": "string",
          "required": true,
          "default": null,
          "description": "Visible benefit copy."
        },
        "ariaLabel": {
          "type": "string",
          "required": false,
          "default": null,
          "description": "Accessible name of the optional action.",
          "defaultExpression": "title"
        },
        "onClick": {
          "type": "() => void",
          "required": false,
          "default": null,
          "description": "Action invoked by keyboard, touch or mouse."
        },
        "className": {
          "type": "string",
          "required": false,
          "default": null,
          "description": "Extra classes for the component’s styled element."
        },
        "style": {
          "type": "CSSProperties",
          "required": false,
          "default": null,
          "description": "Inline styles for the same element."
        }
      },
      "constraints": [
        "Omit onClick for static content. Interactive cards change icon, outline and surface on fine pointer hover.",
        "Use CardRail layout=\\"benefit\\" for up to three cards per mobile page."
      ],
      "example": {
        "imports": [
          "BenefitCard"
        ],
        "tsx": "<BenefitCard title=\\"Membership\\" description=\\"Explore the benefits.\\" icon={<img src=\\"reward.svg\\" alt=\\"\\" />} onClick={() => {}} />"
      }
    },
    {
      "name": "ReviewCard",
      "category": "content",
      "layer": "organisms",
      "file": "src/components/merach-ui/ReviewCard.tsx",
      "propsType": "MerachReviewCardProps",
      "props": {
        "author": {
          "type": "string",
          "required": true,
          "default": null,
          "description": "Reviewer name, also used as the avatar fallback."
        },
        "avatar": {
          "type": "string",
          "required": false,
          "default": null,
          "description": "Optional avatar URL."
        },
        "src": {
          "type": "string",
          "required": true,
          "default": null,
          "description": "Image URL supplied by the caller."
        },
        "alt": {
          "type": "string",
          "required": false,
          "default": "",
          "description": "Alternate text, empty for a decorative image."
        },
        "rating": {
          "type": "number",
          "required": false,
          "default": null,
          "description": "Read-only rating out of five. Omit to hide."
        },
        "ariaLabel": {
          "type": "string",
          "required": true,
          "default": null,
          "description": "Accessible name of the review action."
        },
        "onOpen": {
          "type": "() => void",
          "required": true,
          "default": null,
          "description": "Open details or invoke the caller’s media action."
        },
        "product": {
          "type": "ReactNode",
          "required": false,
          "default": null,
          "description": "Independent recommendation slot. Prefer ProductCard variant=\\"compact\\"."
        },
        "className": {
          "type": "string",
          "required": false,
          "default": null,
          "description": "Extra classes for the component’s styled element."
        },
        "style": {
          "type": "CSSProperties",
          "required": false,
          "default": null,
          "description": "Inline styles for the same element."
        }
      },
      "constraints": [
        "The review action and product action are sibling controls. Neither action assumes a player, a cart, or a backend.",
        "Review uses 6px desktop and 8px mobile corners. The product strip uses 4px."
      ],
      "example": {
        "imports": [
          "ReviewCard",
          "ProductCard"
        ],
        "tsx": "<ReviewCard author=\\"Liam\\" src=\\"story.jpg\\" rating={5} ariaLabel=\\"Open Liam’s review\\" onOpen={() => {}} product={<ProductCard variant=\\"compact\\" title=\\"T12\\" detailText=\\"Learn More\\" onDetail={() => {}} />} />"
      }
    },
    {
      "name": "ImageHotspots",
      "category": "data-display",
      "layer": "organisms",
      "file": "src/components/merach-ui/ImageHotspots.tsx",
      "propsType": "MerachImageHotspotsProps",
      "props": {
        "src": {
          "type": "string",
          "required": true,
          "default": null,
          "description": "Scene image URL."
        },
        "alt": {
          "type": "string",
          "required": true,
          "default": null,
          "description": "Scene image alternative text."
        },
        "points": {
          "type": "MerachHotspot[]",
          "required": true,
          "default": null,
          "description": "Feature annotations positioned against the visible image."
        },
        "mobileKey": {
          "type": "string",
          "required": false,
          "default": null,
          "description": "At 767px and below show just this pin. Omit to keep all pins."
        },
        "value": {
          "type": "string | null",
          "required": false,
          "default": null,
          "description": "Controlled open point key. Use null to dismiss."
        },
        "defaultValue": {
          "type": "string | null",
          "required": false,
          "default": null,
          "description": "Initial open key in uncontrolled mode. Defaults to closed."
        },
        "onChange": {
          "type": "(key: string | null) => void",
          "required": false,
          "default": null,
          "description": "Receives pin changes, mobile fallback and dismissal."
        },
        "children": {
          "type": "ReactNode",
          "required": false,
          "default": null,
          "description": "Bottom overlay for an optional heading and action."
        },
        "className": {
          "type": "string",
          "required": false,
          "default": null,
          "description": "Extra classes for the component's styled element."
        },
        "style": {
          "type": "CSSProperties",
          "required": false,
          "default": null,
          "description": "Inline styles for the same element."
        }
      },
      "constraints": [
        "Pin coordinates use percentages of the visible stage, not source image pixels. Use mobileX and mobileY to compensate for a new crop.",
        "Repeat click, Escape or stage background closes the active annotation. Pulsing stops with reduced motion."
      ],
      "example": {
        "imports": [
          "ImageHotspots"
        ],
        "tsx": "<ImageHotspots src=\\"/gym.webp\\" alt=\\"Training system\\" defaultValue=\\"frame\\" mobileKey=\\"frame\\" points={[{ key: \\"frame\\", x: 55, y: 68, mobileX: 27, mobileY: 44, title: \\"Steel frame\\", description: \\"See how the frame is built.\\" }]} />"
      }
    },
    {
      "name": "BundlePicker",
      "category": "commerce",
      "layer": "organisms",
      "file": "src/components/merach-ui/BundlePicker.tsx",
      "propsType": "MerachBundlePickerProps",
      "props": {
        "title": {
          "type": "string",
          "required": true,
          "default": null,
          "description": "Bundle heading."
        },
        "subtitle": {
          "type": "string",
          "required": false,
          "default": null,
          "description": "Secondary heading, on a separate line on phones."
        },
        "options": {
          "type": "MerachBundleOption[]",
          "required": true,
          "default": null,
          "description": "Selectable configurations with image, price and contents. Empty returns null."
        },
        "symbol": {
          "type": "string",
          "required": false,
          "default": "$",
          "description": "Currency symbol for option and total prices."
        },
        "value": {
          "type": "string",
          "required": false,
          "default": null,
          "description": "Controlled option key."
        },
        "defaultValue": {
          "type": "string",
          "required": false,
          "default": null,
          "defaultExpression": "first enabled option key",
          "description": "Initial option key."
        },
        "onChange": {
          "type": "(key: string) => void",
          "required": false,
          "default": null,
          "description": "Called when an enabled option is chosen."
        },
        "ariaLabel": {
          "type": "string",
          "required": false,
          "default": null,
          "defaultExpression": "title",
          "description": "Radio group name."
        },
        "detailText": {
          "type": "string",
          "required": false,
          "default": "Learn More",
          "description": "Secondary action label."
        },
        "addText": {
          "type": "string",
          "required": false,
          "default": "Add to Cart",
          "description": "Primary action label."
        },
        "onDetail": {
          "type": "(option: MerachBundleOption) => void",
          "required": false,
          "default": null,
          "description": "Receives the displayed option. Omit to hide the details button."
        },
        "onAdd": {
          "type": "(option: MerachBundleOption) => void",
          "required": false,
          "default": null,
          "description": "Receives the selected enabled option. Omit to hide the add button."
        },
        "className": {
          "type": "string",
          "required": false,
          "default": null,
          "description": "Extra classes for the component's styled element."
        },
        "style": {
          "type": "CSSProperties",
          "required": false,
          "default": null,
          "description": "Inline styles for the same element."
        }
      },
      "constraints": [
        "Composes Image, RadioGroup, Radio, Price, Tag and Button. The host owns cart and detail behaviour.",
        "The disclosure initially opens on desktop. It resets when crossing the 767/768px breakpoint.",
        "Supply individual prices, contents and labels per tier. No automatic savings calculation."
      ],
      "example": {
        "imports": [
          "BundlePicker"
        ],
        "tsx": "<BundlePicker title=\\"Home Gym\\" defaultValue=\\"plus\\" options={[{ key: \\"base\\", label: \\"Base\\", name: \\"Bike\\", image: \\"/bike.webp\\", imageAlt: \\"Bike\\", price: 299 }, { key: \\"plus\\", label: \\"Plus\\", name: \\"Bike + Mat\\", image: \\"/set.webp\\", imageAlt: \\"Bike and mat\\", price: 329, originalPrice: 349, savings: \\"Save $20\\", items: [\\"Bike\\", \\"Mat\\"] }]} onAdd={() => {}} />"
      }
    },
    {
      "name": "StoreHeader",
      "category": "navigation",
      "layer": "organisms",
      "file": "src/components/merach-ui/StoreHeader.tsx",
      "propsType": "MerachStoreHeaderProps",
      "props": {
        "logo": {
          "type": "ReactNode",
          "required": true,
          "default": null,
          "description": "文字或具备可访问名称的品牌图。"
        },
        "homeHref": {
          "type": "string",
          "required": true,
          "default": null
        },
        "announcement": {
          "type": "ReactNode",
          "required": false,
          "default": null
        },
        "announcementHref": {
          "type": "string",
          "required": false,
          "default": null
        },
        "overlay": {
          "type": "boolean",
          "required": false,
          "default": false,
          "description": "桌面导航覆盖后续主视觉，手机导航保持在文档流中。"
        },
        "items": {
          "type": "MerachStoreNavItem[]",
          "required": true,
          "default": null
        },
        "menuItems": {
          "type": "MerachStoreNavItem[]",
          "required": false,
          "default": null,
          "description": "移动菜单及搜索默认项目。",
          "defaultExpression": "items"
        },
        "searchItems": {
          "type": "MerachStoreNavItem[]",
          "required": false,
          "default": [],
          "description": "输入关键字后，与菜单项一起按 label 及 keywords 过滤。"
        },
        "region": {
          "type": "MerachStoreTool",
          "required": false,
          "default": null,
          "description": "仅桌面展示。"
        },
        "account": {
          "type": "MerachStoreTool",
          "required": false,
          "default": null
        },
        "bag": {
          "type": "MerachStoreTool",
          "required": false,
          "default": null
        },
        "menuIcon": {
          "type": "ReactNode",
          "required": false,
          "default": null,
          "defaultExpression": "<Menu /> from lucide-react"
        },
        "searchIcon": {
          "type": "ReactNode",
          "required": false,
          "default": null,
          "defaultExpression": "<SearchIcon /> from lucide-react"
        },
        "navLabel": {
          "type": "string",
          "required": false,
          "default": "Main navigation"
        },
        "menuLabel": {
          "type": "string",
          "required": false,
          "default": "Menu"
        },
        "searchLabel": {
          "type": "string",
          "required": false,
          "default": "Search"
        },
        "searchPlaceholder": {
          "type": "string",
          "required": false,
          "default": "Search equipment and collections"
        },
        "emptyText": {
          "type": "string",
          "required": false,
          "default": "No results found."
        },
        "closeLabel": {
          "type": "string",
          "required": false,
          "default": "Close"
        },
        "className": {
          "type": "string",
          "required": false,
          "default": null,
          "description": "Extra classes for the component's styled element."
        },
        "style": {
          "type": "CSSProperties",
          "required": false,
          "default": null,
          "description": "Inline styles for the same element."
        },
        "searchTitle": {
          "type": "string",
          "required": false,
          "default": null,
          "description": "Search dialog heading. Defaults to searchLabel."
        }
      },
      "constraints": [
        "菜单与补充搜索数据使用不同的 label，每项提供 href 或 onSelect。",
        "公告及徽标只放展示内容。菜单与搜索复用 Dialog，支持 Esc 和焦点恢复。"
      ],
      "example": {
        "imports": [
          "StoreHeader"
        ],
        "tsx": "<StoreHeader homeHref=\\"#home\\" logo=\\"MERACH\\" items={[{ label: \\"Sale\\", href: \\"#bundle\\" }]} announcement=\\"Spring sale\\" announcementHref=\\"#bundle\\" />"
      }
    },
    {
      "name": "StoreFooter",
      "category": "navigation",
      "layer": "organisms",
      "file": "src/components/merach-ui/StoreFooter.tsx",
      "propsType": "MerachStoreFooterProps",
      "props": {
        "id": {
          "type": "string",
          "required": false,
          "default": null
        },
        "support": {
          "type": "MerachStoreFooterGroup",
          "required": false,
          "default": null
        },
        "policy": {
          "type": "MerachStoreFooterGroup",
          "required": false,
          "default": null
        },
        "company": {
          "type": "MerachStoreFooterGroup",
          "required": false,
          "default": null
        },
        "newsletterTitle": {
          "type": "ReactNode",
          "required": false,
          "default": null
        },
        "newsletter": {
          "type": "ReactNode",
          "required": false,
          "default": null,
          "description": "订阅区域，优先传 SubscribeForm。"
        },
        "social": {
          "type": "MerachStoreNavItem[]",
          "required": false,
          "default": null
        },
        "region": {
          "type": "MerachStoreNavItem",
          "required": false,
          "default": null
        },
        "downloads": {
          "type": "MerachStoreFooterGroup",
          "required": false,
          "default": null
        },
        "downloadsId": {
          "type": "string",
          "required": false,
          "default": null
        },
        "legal": {
          "type": "ReactNode",
          "required": false,
          "default": null
        },
        "payments": {
          "type": "ReactNode",
          "required": false,
          "default": null
        },
        "className": {
          "type": "string",
          "required": false,
          "default": null,
          "description": "Extra classes for the component's styled element."
        },
        "style": {
          "type": "CSSProperties",
          "required": false,
          "default": null,
          "description": "Inline styles for the same element."
        }
      },
      "constraints": [
        "链接或操作由调用方指定，图标入口必须具备可访问名称。",
        "支持双列政策链接，下载和地区入口会随断点重排。"
      ],
      "example": {
        "imports": [
          "StoreFooter",
          "SubscribeForm"
        ],
        "tsx": "<StoreFooter support={{ title: \\"Support\\", items: [{ label: \\"Contact\\", href: \\"#contact\\" }] }} newsletterTitle=\\"Subscribe\\" newsletter={<SubscribeForm description=\\"Preview only\\" onSubscribe={() => {}} />} legal=\\"© MERACH\\" />"
      }
    },
    {
      "name": "SubscribeForm",
      "category": "forms",
      "layer": "molecules",
      "file": "src/components/merach-ui/SubscribeForm.tsx",
      "propsType": "MerachSubscribeFormProps",
      "props": {
        "value": {
          "type": "string",
          "required": false,
          "default": null
        },
        "defaultValue": {
          "type": "string",
          "required": false,
          "default": ""
        },
        "onChange": {
          "type": "(email: string) => void",
          "required": false,
          "default": null
        },
        "onSubscribe": {
          "type": "(email: string) => void | Promise<void>",
          "required": true,
          "default": null,
          "description": "原生必填及邮箱校验后调用。组件不会自行请求网络。"
        },
        "label": {
          "type": "string",
          "required": false,
          "default": "Email address"
        },
        "placeholder": {
          "type": "string",
          "required": false,
          "default": "Enter your e-mail"
        },
        "submitText": {
          "type": "string",
          "required": false,
          "default": "Submit"
        },
        "description": {
          "type": "ReactNode",
          "required": false,
          "default": null,
          "description": "关联到输入框的常驻说明。"
        },
        "failureText": {
          "type": "string",
          "required": false,
          "default": "Unable to subscribe. Please try again.",
          "description": "提交回调抛错或返回被拒绝的 Promise 时显示。"
        },
        "disabled": {
          "type": "boolean",
          "required": false,
          "default": false
        },
        "className": {
          "type": "string",
          "required": false,
          "default": null,
          "description": "Extra classes for the component's styled element."
        },
        "style": {
          "type": "CSSProperties",
          "required": false,
          "default": null,
          "description": "Inline styles for the same element."
        }
      },
      "constraints": [
        "输入框与按钮间隔 8px，默认按钮水平内边距 20px，圆角均为 8px。",
        "等待回调期间防止重复提交。示例须明确说明仅供本地演示。"
      ],
      "example": {
        "imports": [
          "SubscribeForm"
        ],
        "tsx": "<SubscribeForm label=\\"电子邮箱\\" placeholder=\\"请输入邮箱\\" submitText=\\"订阅\\" description=\\"仅本地演示，不会发送邮箱。\\" onSubscribe={() => {}} />"
      }
    }
  ]
}
`);function R(e){return[e.reactImports&&`import { `+e.reactImports.join(`, `)+` } from 'react';`,`import { `+e.imports.join(`, `)+` } from '@/components/merach-ui';`,`
export function Example() {`,e.setup&&`  `+e.setup,`  return (
    `+e.tsx+`
  );`,`}`].filter(Boolean).join(`
`)}function z(){let[e,t]=(0,D.useState)(``);return(0,O.jsxs)(`div`,{className:`mv3-banner-example`,children:[(0,O.jsx)(s,{slides:C,variant:`brand`,ariaLabel:`品牌横幅`,onChange:()=>t(``),actions:e=>(0,O.jsx)(v,{preset:`brand`,variant:`white`,onClick:()=>t(e.title),children:`Learn More`})}),(0,O.jsx)(`p`,{role:`status`,className:`mv3-doc-note mt-3`,children:e||`切换分页点或滑动图片，点击按钮查看当前标题。`})]})}function B({entry:e}){switch(e){case`CardRail`:case`FeatureCard`:case`BenefitCard`:case`ReviewCard`:case`ProductCard`:return(0,O.jsx)(j,{entry:e});case`ImageHotspots`:case`BundlePicker`:return(0,O.jsx)(F,{entry:e});case`StoreHeader`:case`StoreFooter`:return(0,O.jsx)(I,{entry:e});case`AwardStrip`:return(0,O.jsx)(`div`,{className:`mv3-award-example`,children:(0,O.jsx)(w,{})});case`MediaBanner`:return(0,O.jsx)(z,{});default:return null}}function V({entry:e}){let t=L.components.find(t=>t.name===e),n=t.homepageExample??t.example,r=e===`ProductCard`?L.types.MerachProductStripProps.props:t.props,i=Object.entries(r).map(([e,t])=>({name:e+(t.required?` *`:``),type:t.type,def:t.defaultExpression??(t.default==null?`—`:String(t.default)),desc:t.description??``}));return(0,O.jsxs)(`div`,{className:`mv3-doc`,"data-component":e,children:[(0,O.jsx)(B,{entry:e},e),(0,O.jsx)(b,{code:R(n)}),(0,O.jsx)(`p`,{className:`mv3-doc-note`,children:`* 为必填参数。请替换示例资源和回调。`}),(0,O.jsx)(S,{rows:i})]})}export{V as default};