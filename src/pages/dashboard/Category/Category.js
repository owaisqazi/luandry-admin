/* eslint-disable no-alert */
/* eslint-disable no-unused-vars */
/* eslint-disable react-hooks/exhaustive-deps */
/* eslint-disable react/prop-types */
import * as Yup from 'yup';
import { useState, useEffect, useMemo } from 'react';
import MaterialReactTable from 'material-react-table';
import EditIcon from '@mui/icons-material/Edit';
import { yupResolver } from '@hookform/resolvers/yup';
import { Delete as DeleteIcon, RemoveRedEyeOutlined } from '@mui/icons-material';
import Backdrop from '@mui/material/Backdrop';
import Modal from '@mui/material/Modal';
import Fade from '@mui/material/Fade';
import Typography from '@mui/material/Typography';
import { useNavigate, Link as RouterLink } from 'react-router-dom';
import { Box, Button, Card, Container, Grid, IconButton, Stack } from '@mui/material';
import { LoadingButton } from '@mui/lab';
import CloudUploadIcon from '@mui/icons-material/CloudUpload';
import { useSnackbar } from 'notistack';
import { useForm } from 'react-hook-form';
import { useDispatch, useSelector } from '../../../redux/store';
// import { getelements } from '../../../redux/slices/element';
import { PATH_DASHBOARD } from '../../../routes/paths';
import Page from '../../../components/Page';
import Iconify from '../../../components/Iconify';
import HeaderBreadcrumbs from '../../../components/HeaderBreadcrumbs';
import axios from '../../../utils/axios';
import { FormProvider, RHFTextField, RHFDescription } from '../../../components/hook-form';
// import axiosInstance from '../../../utils/axios';

const style = {
  position: 'absolute',
  top: '50%',
  left: '50%',
  transform: 'translate(-50%, -50%)',
  width: 400,
  bgcolor: 'background.paper',
  boxShadow: 24,
  padding: '40px 10px',
  borderRadius: '10px',
};

export default function Category() {
  const { enqueueSnackbar } = useSnackbar();
  const [tableData, setTableData] = useState([]);

  async function Getdata() {
    try {
      await axios.get(`admin/categories`).then((response) => {
        if (response?.data) {
          setTableData(response?.data?.data);
          // enqueueSnackbar('Customer Deleted Successfully');
          // AllUsers();
        }
      });
    } catch (error) {
      console.error(error);
    }
  }
  useEffect(() => {
    Getdata();
  }, []);
  async function handleDelete(rowdata) {
    try {
      await axios.delete(`admin/categories/${rowdata}`).then((response) => {
        if (response?.data?.status === true) {
          enqueueSnackbar('Cetegories Deleted Successfully');
          Getdata();
        }
      });
    } catch (error) {
      enqueueSnackbar(error?.message, {
        variant: 'error',
      });
      console.error(error);
    }
  }
  const navigate = useNavigate();
  const Goto = (index) => {
    localStorage.setItem('cat_id', index);
    navigate(PATH_DASHBOARD.bundles.bundles);
  };
  const Gotoone = (index) => {
    localStorage.setItem('cat_id', index);
    navigate(PATH_DASHBOARD.bundles.bundles);
  };
  const columns = useMemo(
    () => [
      {
        accessorKey: 'id',
        header: 'ID',
        size: 1,
      },
      {
        accessorKey: 'title',
        header: 'Title',
        size: 10,
      },

      // {
      //   accessorKey: 'description',
      //   header: 'Description',
      //   size: 10,
      //   Cell: ({ row }) => {
      //     console.log(row.original, 'row.original');
      //     return <div>{row?.original?.description}</div>;
      //   },
      // },
      {
        accessorKey: 'data',
        header: 'Services',
        size: 10,
        Cell: ({ row }) => (
          <Button
            variant="contained"
            startIcon={<Iconify icon="eva:plus-fill" />}
            onClick={() => Gotoone(row.original.id)}
            // component={RouterLink}
            // to={PATH_DASHBOARD.element.element}
          >
            Price List
          </Button>
        ),
      },
    ],
    []
  );
  return (
    <Page title="Categery">
      <Container maxWidth="xl">
        <HeaderBreadcrumbs
          heading="Categery"
          links={[{ name: '', href: '' }]}
          action={
            <Button
              variant="contained"
              startIcon={<Iconify icon="eva:plus-fill" />}
              component={RouterLink}
              to={PATH_DASHBOARD.category.addcategory}
            >
              Add Category
            </Button>
          }
        />

        <MaterialReactTable
          columns={columns}
          data={tableData}
          enableRowActions
          renderRowActions={({ row }) => (
            <Box
              sx={{
                display: 'flex',
                flexWrap: 'nowrap',
                gap: '10px',
                justifyContent: 'flex-center',
              }}
            >
              <IconButton
                color="primary"
                sx={{
                  border: '1px solid',
                  borderColor: 'primary.main',
                }}
                onClick={() => {
                  navigate(`/dashboard/editcategory/${row.original.id}`, { state: row.original });
                }}
              >
                <EditIcon />
              </IconButton>
              {/* <IconButton
                color="error"
                sx={{
                  border: '1px solid',
                  borderColor: 'error.main',
                }}
                onClick={() => {
                  navigate(PATH_DASHBOARD.element.viewelement(row.original.id));
                }}
              >
                <RemoveRedEyeOutlined />
              </IconButton> */}
              <IconButton
                color="error"
                sx={{
                  border: '1px solid',
                  borderColor: 'error.main',
                }}
                onClick={() => {
                  handleDelete(row.original.id);
                }}
              >
                <DeleteIcon />
              </IconButton>
            </Box>
          )}
          positionActionsColumn="last"
        />
      </Container>
    </Page>
  );
}
