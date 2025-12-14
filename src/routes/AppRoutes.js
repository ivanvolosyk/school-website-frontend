import { Route, Routes } from 'react-router-dom';
import { ProtectedRoute } from './ProtectedRoute';
import NotFoundPage from '../pages/NotFoundPage';
import Home from '../pages/Home';
import { UnprotectedRoute } from './UnprotectedRoute';
import Login from '../pages/Login';
import Metody from '../pages/Metody';
import Exams from '../pages/Exams';
import Admission from '../pages/Admission';
import Transparent from '../pages/Transparent';
import RingSchedule from '../pages/RingSchedule';
import YearStructure from '../pages/YearStructure';
import LessonSchedule from '../pages/LessonSchedule';
import Certification from '../pages/Certification';
import Statut from '../pages/Statut';
import AdminLicenses from '../pages/AdminLicenses';
import AdminOperationMode from '../pages/AdminOperationMode';
import OperationMode from '../pages/OperationMode';
import Municipality from '../pages/Municipality';
import Achievement from '../pages/Achievement';
import AdminAdministration from '../pages/AdminAdministration';
import Administration from '../pages/Administration';
import MethodicalWork from '../pages/MethodicalWork';
import AdminExams from '../pages/AdminExams';
import AdmissionRules from '../pages/AdmissionRules';
import Signup from '../pages/Signup';
import Pedagogies from '../pages/Pedagogies';
import Rules from '../pages/Rules';
import History from '../pages/History';
import AdminPsychologist from '../pages/AdminPsychologist';
import Psychologist from '../pages/Psychologist';
import AchievementSingle from '../pages/AchievementSingle';
import MethodicalWorkSingle from '../pages/MethodicalWorkSingle';
import ExamsSingle from '../pages/ExamsSingle';
import MunicipalitySingle from '../pages/MunicipalitySingle';
import HistorySingle from '../pages/HistorySingle';
import PsychologistSingle from '../pages/PsychologistSingle';
import Licenses from '../pages/Licenses';
import AdminAchivement from '../pages/AdminAchivement';
import AdminHistory from '../pages/AdminHistory';
import AdminSelfgovernment from '../pages/AdminSelfgovernment';
import AdminClasses from '../pages/AdminClasses';
import StudentDiary from '../pages/StudentDiary';
import StudentDocuments from '../pages/StudentDocuments';
import TeacherClasses from '../pages/TeacherClasses';

export const AppRoutes = () => {
  return (
    <Routes>
      {/* Public pages */}
      <Route path="/login" element={<Login />} />
      <Route path="/signup" element={<Signup />} />
      <Route element={<UnprotectedRoute />}>
        <Route path="/" element={<Home />} />
        <Route path="/operation-mode" element={<OperationMode />} />
        <Route path="/municipality" element={<Municipality />} />
        <Route path="/municipality/:id" element={<MunicipalitySingle />} />
        <Route path="/achievement" element={<Achievement />} />
        <Route path="/achievement/:id" element={<AchievementSingle />} />
        <Route path="/administration" element={<Administration />} />
        <Route path="/methodical-work" element={<MethodicalWork />} />
        <Route path="/methodical-work/:id" element={<MethodicalWorkSingle />} />
        <Route path="/exams" element={<Exams />} />
        <Route path="/admission-rules" element={<AdmissionRules />} />
        <Route path="/exams/:id" element={<ExamsSingle />} />
        <Route path="/pedagogies" element={<Pedagogies />} />
        <Route path="/rules" element={<Rules />} />
        <Route path="/history" element={<History />} />
        <Route path="/history/:id" element={<HistorySingle />} />
        <Route path="/psychologist" element={<Psychologist />} />
        <Route path="/psychologist/:id" element={<PsychologistSingle />} />
        <Route path="/licenses" element={<Licenses />} />
      </Route>

      {/* Protected pages */}
      <Route element={<ProtectedRoute role="admin" />}>
        <Route path="/admin" element={<AdminAdministration />} />
        <Route path="/admin-psychologist" element={<AdminPsychologist />} />
        <Route path="/admin-exams" element={<AdminExams />} />
        <Route path="/admin-achievement" element={<AdminAchivement />} />
        <Route path="/admin-history" element={<AdminHistory />} />
        <Route path="/admin-selfgovernment" element={<AdminSelfgovernment />} />
        <Route path="/admin-operation-mode" element={<AdminOperationMode />} />
        <Route path="/admin-operation-mode/rings" element={<RingSchedule />} />
        <Route
          path="/admin-operation-mode/lessons"
          element={<LessonSchedule />}
        />
        <Route path="/admin-operation-mode/year" element={<YearStructure />} />
        <Route path="/transparent/licenses" element={<AdminLicenses />} />
        <Route path="/admin-classes" element={<AdminClasses />} />
        <Route path="/metody" element={<Metody />} />
        <Route path="/admission" element={<Admission />} />
        <Route path="/transparent" element={<Transparent />} />
        <Route path="/transparent/certification" element={<Certification />} />
        <Route path="/transparent/statut" element={<Statut />} />
      </Route>

      <Route element={<ProtectedRoute role="teacher" />}>
        <Route path="/teacher-classes" element={<TeacherClasses />} />
      </Route>

      <Route element={<ProtectedRoute role="student" />}>
        <Route path="/student-diary" element={<StudentDiary />} />
        <Route path="/student-documents" element={<StudentDocuments />} />
      </Route>

      {/* 404 */}
      <Route path="*" element={<NotFoundPage />} />
    </Routes>
  );
};
