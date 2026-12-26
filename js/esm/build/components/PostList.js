import{Button as n}from"@moodlehq/design-system";import y from"@moodle/lms/block_mylastforummessages/components/PostItem";import{Fragment as c,jsx as t,jsxs as s}from"react/jsx-runtime";/**
 * List of posts with its "Show more" button.
 *
 * @module     block_mylastforummessages/components/PostList
 * @copyright  2026 Pimenko <contact@pimenko.com>
 * @author     Sylvain Revenu - Pimenko 2026
 * @license    https://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 */function f({list:e,display:a,strings:o,loadingMore:m,onLoadMore:l,searching:r=!1}){const p={"--mlfm-lines":a.excerptlines},d=a.layout==="timeline"&&!r&&e.posts.length>0&&e.posts[0].groupkey!=="today";return s(c,{children:[s("ul",{className:`mlfm-items mlfm-layout-${a.layout}`,"data-region":"items",style:p,children:[d&&s("li",{className:"mlfm-tl-item mlfm-tl-emptygroup","data-group":"today",children:[t("div",{className:"mlfm-tl-group","data-region":"groupheader",children:o["group:today"]}),t("div",{className:"mlfm-tl-empty",children:o.timelinenotoday})]}),e.posts.map(i=>t(y,{post:i,display:a,strings:o},i.id))]}),e.hasmore&&t("div",{className:"mlfm-more","data-region":"loadmore",children:t(n,{variant:"secondary",size:"sm",label:m?o.loading:o.loadmore,disabled:m,"aria-busy":m,"data-action":"loadmore",onClick:l})})]})}export{f as default};
