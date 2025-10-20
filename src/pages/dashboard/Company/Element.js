/* eslint-disable no-alert */
/* eslint-disable no-unused-vars */
/* eslint-disable react-hooks/exhaustive-deps */
/* eslint-disable react/prop-types */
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

export default function Element() {
  const { enqueueSnackbar } = useSnackbar();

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
      {
        accessorKey: 'press',
        header: 'press',
        size: 20,
      },
      {
        accessorKey: 'description',
        header: 'Description',
        size: 10,
      },
      {
        accessorKey: 'clean_press',
        header: 'Clean_press',
        size: 10,
        // Cell: ({ row }) =>
        //   row?.original?.status === 'open' ? (
        //     <Button
        //       fullWidth
        //       variant="contained"
        //       color="success"
        //       endIcon={<Iconify icon={'eva:checkmark-circle-2-fill'} />}
        //       onClick={() => {
        //         handleStatus(row?.original?.id, 'close');
        //       }}
        //     >
        //       Active
        //     </Button>
        //   ) : (
        //     <Button
        //       fullWidth
        //       variant="contained"
        //       color="error"
        //       endIcon={<Iconify icon={'eva:close-circle-fill'} />}
        //       onClick={() => {
        //         handleStatus(row?.original?.id, 'open');
        //       }}
        //     >
        //       Deactive
        //     </Button>
        //   ),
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
    ],
    []
  );
  const catID = localStorage.getItem('cat_id');

  const navigate = useNavigate();
  const dispatch = useDispatch();
  const { elements } = useSelector((state) => state.element);
  const filtercategory = elements?.filter((e) => e?.cat_id === Number(catID))
  // console.log(filtercategory,"filtercategory")
  const [tableData, setTableData] = useState([]);

  useEffect(() => {
    dispatch(getelements());
  }, [dispatch]);

  useEffect(() => {
    if (filtercategory.length) {
      setTableData(filtercategory);
    }
  }, [elements]);

  async function handleDelete(rowdata) {
    try {
      await axios.delete(`admin/services/${rowdata}`).then((response) => {
        if (response?.data?.status === true) {
          enqueueSnackbar('Service Deleted Successfully');
          dispatch(getelements());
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
    <Page title="Service">
      <Container maxWidth="xl">
        <HeaderBreadcrumbs
          heading="Service"
          links={[{ name: '', href: '' }]}
          action={
            <Button
              variant="contained"
              startIcon={<Iconify icon="eva:plus-fill" />}
              component={RouterLink}
              to={PATH_DASHBOARD.element.addelement}
            >
              Add Service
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
                  navigate(PATH_DASHBOARD.element.editelement(row.original.id), { state: row.original });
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
