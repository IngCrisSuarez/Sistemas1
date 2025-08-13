import React from "react";
import { Routes, Route} from "react-router-dom";
import {Home, Contacto} from "../pages/web";
import {MainLayout} from "../layouts";

export function WebRouter(){
    
    const loadlayout = (Layout, Page) => {
        return(
          <Layout>
                <Page />
          </Layout>  
        );
    }
    
    return (
        <Routes>
            <Route path="/" element={loadlayout(MainLayout,Home)}></Route>
            <Route path="/contacto/" element={loadlayout(MainLayout,Contacto)}></Route>
            
        </Routes>
    );
}