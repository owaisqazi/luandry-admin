/* eslint-disable no-alert */
/* eslint-disable no-unused-vars */
/* eslint-disable react-hooks/exhaustive-deps */
/* eslint-disable react/prop-types */
/* eslint-disable */
import { useState, useEffect, useMemo } from 'react';
import MaterialReactTable from 'material-react-table';
import EditIcon from '@mui/icons-material/Edit';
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
import { getelements } from '../../../redux/slices/element';
import { PATH_DASHBOARD } from '../../../routes/paths';
import Page from '../../../components/Page';
import Iconify from '../../../components/Iconify';
import HeaderBreadcrumbs from '../../../components/HeaderBreadcrumbs';
import axios from '../../../utils/axios';
import { FormProvider, RHFTextField, RHFDescription } from '../../../components/hook-form';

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

export default function Bundles() {
  const { enqueueSnackbar } = useSnackbar();

  const Gotoone =(id)=>{
    navigate(PATH_DASHBOARD.items.items(id))
  }

  const columns = useMemo(
    () => [
      {
        accessorKey: 'id',
        header: 'ID',
        size: 1,
      },
      {
        accessorKey: 'title',
        header: 'title',
        size: 10,
      },

      {
        accessorKey: 'price',
        header: 'Price',
        size: 10,
      },
    ],
    []
  );

  const navigate = useNavigate();

  const [tableData, setTableData] = useState([]);
  const Id= localStorage.getItem('cat_id')
  async function Getdata() {
    try {
      await axios.get(`view/bundles/${Id}`).then((response) => {

        if (response?.data) {
          setTableData(response?.data?.data)
          // enqueueSnackbar('Customer Deleted Successfully');
          // AllUsers();
        }
      });
    } catch (error) {

      console.error(error);
    }
  }
  useEffect(() => {
    Getdata()
  }, [])
  async function handleDelete(rowdata) {
    try {
      await axios.delete(`admin/bundles/${rowdata}`).then((response) => {
        if (response?.data?.status === true) {
          enqueueSnackbar('Service Deleted Successfully');
          Getdata()
        }
      });
    } catch (error) {
      enqueueSnackbar(error?.message, {
        variant: 'error',
      });
      console.error(error);
    }
  }

  async function handleStatus(id, status) {
    try {
      const formData = new FormData();
      formData.append('status', status);
      await axios.put(`admin/services/${id}`, formData).then((response) => {
        if (response?.data?.status === true) {
          enqueueSnackbar('Service Status Changed Successfully');
          Getdata()
        }
      });
    } catch (error) {
      enqueueSnackbar(error?.message, {
        variant: 'error',
      });
      console.error(error);
    }
  }

  return (
    <Page title="Price List">
      <Container maxWidth="xl">
        <HeaderBreadcrumbs
          heading="Price List"
          links={[{ name: '', href: '' }]}
          action={
            <Button
              variant="contained"
              startIcon={<Iconify icon="eva:plus-fill" />}
              component={RouterLink}
              to={'/dashboard/addbundles'}
            >
              Add Price List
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
                  navigate(`/dashboard/editbundle/${row.original.id}`, { state: row.original });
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
