import React from 'react';
import ModalYearStructure from '../ModalYearStructure';
import ModalLessonSchedule from '../ModalLessonSchedule';
import ModalMetody from '../ModalMetody';
import ModalPsycho from '../ModalPsycho';
import ModalCertification from '../ModalCertification';
import ModalStatut from '../ModalStatut';
import ModalLinenses from '../ModalLicenses';
import ModalExams from '../ModalExams';
import ModalAchievements from '../ModalAchievements';
import ModalHistory from '../ModalHistory';
import ModalSelfgovernment from '../ModalSelfgovernment';
import { apiFetch } from '../../services/api';
import ModalClass from '../ModalClass';

export const Row = ({ height, row, role, type, fetchData }) => {
  // console.log(row)

  const rowStyle = {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    height: height,
    padding: '10px 30px',
    border: '1px solid #D9D9D9',
    borderRadius: '20px',
    fontSize: '16px',
  };
  const buttons = {
    display: 'flex',
    gap: '20px',
    alignItems: 'center',
    fontSize: '16px',
  };
  const divider = {
    display: 'block',
    width: '1px',
    height: '40px',
    backgroundColor: '#D9D9D9',
  };
  const handleDelete = async () => {
    let deleteUrl;
    if (type === 'year_structure') {
      deleteUrl = `school-structure`;
    }
    if (type === 'lessons') {
      deleteUrl = `lessons`;
    }
    if (type === 'attestation') {
      deleteUrl = `attestation`;
    }
    if (type === 'statut') {
      deleteUrl = `statut`;
    }
    if (type === 'licenses') {
      deleteUrl = `licenses`;
    }
    if (type === 'methodica') {
      deleteUrl = `methodica`;
    }
    if (type === 'psychologist') {
      deleteUrl = `psychologist`;
    }
    if (type === 'exam') {
      deleteUrl = `exam`;
    }
    if (type === 'achievement') {
      deleteUrl = `achievement`;
    }
    if (type === 'achievements') {
      deleteUrl = `achievements`;
    }
    if (type === 'history') {
      deleteUrl = `history`;
    }
    if (type === 'selfgovernment') {
      deleteUrl = `selfgovernment`;
    }
    if (type === 'classes') {
      deleteUrl = `classes`;
    }
    try {
      await apiFetch(`/${deleteUrl}/${row._id}`, {
        method: 'DELETE',
        headers: {
          'Content-Type': 'application/json',
        },
      });

      fetchData();
      console.log('deleted successfully');
    } catch (error) {
      console.error('Error:', error);
    }
  };

  return (
    <div style={rowStyle}>
      <div style={buttons}>
        {row.mainPhoto ? (
          <img
            src={`http://localhost:8080/${type}/files/${row.mainPhoto}`}
            alt="зображення"
            style={{ height: '110px' }}
          />
        ) : row.files && row.files.length > 0 ? (
          <img
            src={`http://localhost:8080/${type}/files/${row.files[0]}`}
            alt="зображення"
            style={{ height: '110px' }}
          />
        ) : null}
        {type === 'classes' ? (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '5px' }}>
            <p>
              <strong>Назва класу:</strong> {row.name}
            </p>
            <p>
              <strong>Рік:</strong> {row.year}
            </p>
          </div>
        ) : (
          <p style={{ fontSize: '18px' }}>{row.title}</p>
        )}
      </div>
      {role === 'admin' && (
        <div style={buttons}>
          {!type && <p>Редагувати</p>}
          {type === 'year_structure' && (
            <ModalYearStructure
              type={'edit'}
              id={row._id}
              fetchList={fetchData}
            />
          )}
          {type === 'lessons' && (
            <ModalLessonSchedule
              type={'edit'}
              id={row._id}
              fetchSchedules={fetchData}
            />
          )}
          {type === 'methodica' && (
            <ModalMetody type={'edit'} id={row._id} fetchMetody={fetchData} />
          )}
          {type === 'exam' && (
            <ModalExams type={'edit'} id={row._id} fetchExams={fetchData} />
          )}
          {type === 'psychologist' && (
            <ModalPsycho
              type={'edit'}
              id={row._id}
              fetchPsychologist={fetchData}
            />
          )}
          {type === 'attestation' && (
            <ModalCertification
              type={'edit'}
              id={row._id}
              fetchCertification={fetchData}
            />
          )}
          {type === 'statut' && (
            <ModalStatut type={'edit'} id={row._id} fetchStatut={fetchData} />
          )}
          {type === 'achievements' && (
            <ModalAchievements
              type={'edit'}
              id={row._id}
              fetchAchivement={fetchData}
            />
          )}
          {type === 'history' && (
            <ModalHistory type={'edit'} id={row._id} fetchHistory={fetchData} />
          )}
          {type === 'selfgovernment' && (
            <ModalSelfgovernment
              type={'edit'}
              id={row._id}
              fetchSelfgovernment={fetchData}
            />
          )}
          {type === 'licenses' && (
            <ModalLinenses
              type={'edit'}
              id={row._id}
              fetchLicenses={fetchData}
            />
          )}
          {type === 'classes' && (
            <ModalClass type={'edit'} id={row._id} fetchClasses={fetchData} />
          )}
          <div style={divider}></div>
          <button
            style={{
              color: 'red',
              backgroundColor: 'transparent',
              cursor: 'pointer',
              fontSize: '16px',
            }}
            onClick={handleDelete}
          >
            Видалити
          </button>
        </div>
      )}
    </div>
  );
};
