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

export default function Cards() {
  const { enqueueSnackbar } = useSnackbar();

  const Gotoone = (id) => {
    navigate(PATH_DASHBOARD.Carditems.Carditems(id))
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
        accessorKey: 'description',
        header: 'Description',
        size: 10,
      },
      {
        accessorKey: 'image',
        header: 'Image',
        size: 2,
        Cell: ({ row }) => (
          <img
            src={row?.original?.image}
            alt="clinic"
            style={{ width: '60px', height: '60px', borderRadius: '15px' }}
          />
        ),
      },
      {
        accessorKey: 'data',
        header: 'Card Item',
        size: 10,
        Cell: ({ row }) => (
          <Button
            variant="contained"
            startIcon={<Iconify icon="eva:plus-fill" />}
            onClick={() => Gotoone(row.original.id)}
          // component={RouterLink}
          // to={PATH_DASHBOARD.element.element}
          >
            Add Items
          </Button>
        ),
      }
    ],
    []
  );

  const navigate = useNavigate();

  const [tableData, setTableData] = useState([]);

  async function Getdata() {
    try {
      await axios.get(`admin/cards`).then((response) => {
        console.log(response, "cards")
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
      await axios.delete(`admin/cards/${rowdata}`).then((response) => {
        if (response?.data?.status === true) {
          enqueueSnackbar('Cards Deleted Successfully');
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
    <Page title="Cards">
      <Container maxWidth="xl">
        <HeaderBreadcrumbs
          heading="Cards"
          links={[{ name: '', href: '' }]}
          action={
            <Button
              variant="contained"
              startIcon={<Iconify icon="eva:plus-fill" />}
              component={RouterLink}
              to={'/dashboard/addcards'}
            >
              Add Cards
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
                  navigate(`/dashboard/editcards/${row.original.id}`, { state: row.original });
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
