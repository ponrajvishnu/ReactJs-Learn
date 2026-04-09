import { useState, useEffect } from 'react';
import { Route, BrowserRouter, Routes, Navigate } from 'react-router-dom';
import { Suspense, lazy } from 'react';

const Lists = lazy(() => import('./components/Lists'))
const FileUploads = lazy(() => import('./components/FileUpload'))
const UsersList = lazy(() => import('./components/UserList'))
const Scroll = lazy(() => import('./components/Scroll'))
const FormSubmit = lazy(() => import('./components/FormSubmission'))
const Theme = lazy(() => import('./components/ToggleTheme'))
const CopyClip = lazy(() => import('./components/CopyText'))
const ShowTime = lazy(() => import('./components/ShowTime'))
const Accordion = lazy(() => import('./components/Accordion'))
const ButtonDisable = lazy(() => import('./components/ButtonDisable'))
const Demo = lazy(() => import('./components/Demo'))

// import Lists from './components/Lists';
// import FileUploads from './components/FileUpload';

function App() {
  return <div id="wrapper">
    <BrowserRouter>
      <Routes>
        <Route path='/' element={<Lists/>}/>
        <Route path='/file-upload' element={<FileUploads/>} />
        <Route path='/users-list' element={<UsersList />} />
        <Route path='/scroll-area' element={<Scroll />} />
        <Route path='/form-submit' element={<FormSubmit />} />
        <Route path='/theme' element={<Theme />} />
        <Route path='/copy-clip' element={<CopyClip />} />
        <Route path='/show-time' element={<ShowTime />} />
        <Route path='/accordion' element={<Accordion />} />
        <Route path='/button-disable' element={<ButtonDisable />} />
        <Route path='/demo' element={<Demo />} />
        <Route path='*' element={<Lists/>}/>
      </Routes>
    </BrowserRouter> 
  </div>
}

export default App;