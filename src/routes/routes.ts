import { lazy, type JSX, type LazyExoticComponent } from "react";
//import { LazyPage1, LazyPage2, LazyPage3 } from "../01-lazyLoad/pages";


type JSXComponent = () => JSX.Element

interface Route {
    to: string;
    path: string;
    Component: LazyExoticComponent<JSXComponent> | (() => JSX.Element) ;
    name: string
}

const Lazy1 = lazy(() => import(/* webPackChunkName: "LazyPage 1"*/'../01-lazyLoad/pages/LazyPage1'))
const Lazy2 = lazy(() => import(/* webPackChunkName: "LazyPage 2"*/'../01-lazyLoad/pages/LazyPage2'))
const Lazy3 = lazy(() => import(/* webPackChunkName: "LazyPage 3"*/'../01-lazyLoad/pages/LazyPage3'))

export const routes: Route[] = [
    {
        to: '/lazy-1',
        path: 'lazy-1',
        Component: Lazy1,
        name: 'lazy 1'
    },
    {
        to: '/lazy-2',
        path: 'lazy-2',
        Component: Lazy2,
        name: 'lazy 2'
    },
    {
        to: '/lazy-3',
        path: 'lazy-3',
        Component: Lazy3,
        name: 'lazy 3'
    }
]