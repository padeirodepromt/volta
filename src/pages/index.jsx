import Layout from "./Layout.jsx";

import Home from "./Home";

import Dashboard from "./Dashboard";

import Lesson from "./Lesson";

import Admin from "./Admin";

import EditLesson from "./EditLesson";

import Sales from "./Sales";

import Payment from "./Payment";

import PrivacyPolicy from "./PrivacyPolicy";

import Terms from "./Terms";

import Contact from "./Contact";

import EditQnA from "./EditQnA";

import ManageButtons from "./ManageButtons";

import EditFeaturedLessons from "./EditFeaturedLessons";

import VisualEditor from "./VisualEditor";

import ManageSupportMaterials from "./ManageSupportMaterials";

import Ponte from "./Ponte";

import ManageAgentDocuments from "./ManageAgentDocuments";

import ManageNavigation from "./ManageNavigation";

import Blog from "./Blog";

import BlogPost from "./BlogPost";

import Garantia from "./Garantia";

import HomeContentDocument from "./HomeContentDocument";

import Institucional from "./Institucional";

import Jornada from "./Jornada";

import Santuario from "./Santuario";

import { BrowserRouter as Router, Route, Routes, useLocation } from 'react-router-dom';

const PAGES = {
    
    Home: Home,
    
    Dashboard: Dashboard,
    
    Lesson: Lesson,
    
    Admin: Admin,
    
    EditLesson: EditLesson,
    
    Sales: Sales,
    
    Payment: Payment,
    
    PrivacyPolicy: PrivacyPolicy,
    
    Terms: Terms,
    
    Contact: Contact,
    
    EditQnA: EditQnA,
    
    ManageButtons: ManageButtons,
    
    EditFeaturedLessons: EditFeaturedLessons,
    
    VisualEditor: VisualEditor,
    
    ManageSupportMaterials: ManageSupportMaterials,
    
    Ponte: Ponte,
    
    ManageAgentDocuments: ManageAgentDocuments,
    
    ManageNavigation: ManageNavigation,
    
    Blog: Blog,
    
    BlogPost: BlogPost,
    
    Garantia: Garantia,
    
    HomeContentDocument: HomeContentDocument,
    
    Institucional: Institucional,
    
    Jornada: Jornada,
    
    Santuario: Santuario,
    
}

function _getCurrentPage(url) {
    if (url.endsWith('/')) {
        url = url.slice(0, -1);
    }
    let urlLastPart = url.split('/').pop();
    if (urlLastPart.includes('?')) {
        urlLastPart = urlLastPart.split('?')[0];
    }

    const pageName = Object.keys(PAGES).find(page => page.toLowerCase() === urlLastPart.toLowerCase());
    return pageName || Object.keys(PAGES)[0];
}

// Create a wrapper component that uses useLocation inside the Router context
function PagesContent() {
    const location = useLocation();
    const currentPage = _getCurrentPage(location.pathname);
    
    return (
        <Layout currentPageName={currentPage}>
            <Routes>            
                
                    <Route path="/" element={<Home />} />
                
                
                <Route path="/Home" element={<Home />} />
                
                <Route path="/Dashboard" element={<Dashboard />} />
                
                <Route path="/Lesson" element={<Lesson />} />
                
                <Route path="/Admin" element={<Admin />} />
                
                <Route path="/EditLesson" element={<EditLesson />} />
                
                <Route path="/Sales" element={<Sales />} />
                
                <Route path="/Payment" element={<Payment />} />
                
                <Route path="/PrivacyPolicy" element={<PrivacyPolicy />} />
                
                <Route path="/Terms" element={<Terms />} />
                
                <Route path="/Contact" element={<Contact />} />
                
                <Route path="/EditQnA" element={<EditQnA />} />
                
                <Route path="/ManageButtons" element={<ManageButtons />} />
                
                <Route path="/EditFeaturedLessons" element={<EditFeaturedLessons />} />
                
                <Route path="/VisualEditor" element={<VisualEditor />} />
                
                <Route path="/ManageSupportMaterials" element={<ManageSupportMaterials />} />
                
                <Route path="/Ponte" element={<Ponte />} />
                
                <Route path="/ManageAgentDocuments" element={<ManageAgentDocuments />} />
                
                <Route path="/ManageNavigation" element={<ManageNavigation />} />
                
                <Route path="/Blog" element={<Blog />} />
                
                <Route path="/BlogPost" element={<BlogPost />} />
                
                <Route path="/Garantia" element={<Garantia />} />
                
                <Route path="/HomeContentDocument" element={<HomeContentDocument />} />
                
                <Route path="/Institucional" element={<Institucional />} />
                
                <Route path="/Jornada" element={<Jornada />} />
                
                <Route path="/Santuario" element={<Santuario />} />
                
            </Routes>
        </Layout>
    );
}

export default function Pages() {
    return (
        <Router>
            <PagesContent />
        </Router>
    );
}