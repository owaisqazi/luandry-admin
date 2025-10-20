/* eslint-disable no-unused-vars */
/* eslint-disable react-hooks/exhaustive-deps */
/* eslint-disable eqeqeq */
/* eslint-disable arrow-body-style */
/* eslint-disable react/prop-types */
import { useState, useEffect, useMemo } from 'react';
import MaterialReactTable from 'material-react-table';
import { Delete as DeleteIcon, RemoveRedEyeOutlined } from '@mui/icons-material';
import { useNavigate } from 'react-router-dom';
// @mui
import { Box, Button, Container, IconButton } from '@mui/material';
// redux
import { useSnackbar } from 'notistack';
// routes
import { PATH_DASHBOARD } from '../../../routes/paths';
// components
import Page from '../../../components/Page';
import Iconify from '../../../components/Iconify';
import HeaderBreadcrumbs from '../../../components/HeaderBreadcrumbs';
import axiosInstance from '../../../utils/axios';

// ----------------------------------------------------------------------

export default function Order() {
  const { enqueueSnackbar } = useSnackbar();

  const columns = useMemo(
    () => [
      {
        accessorKey: 'id',
        header: 'ID',
        size: 5,
      },
      {
        accessorKey: 'contacts', // Key for the column
        header: 'Name',
        size: 2,
        Cell: ({ row }) => {
          const contacts = row?.original?.contacts; // Access the contacts array
          console.log(contacts, 'contacts -->');
      
          return (
            <div>
              {Array.isArray(contacts) && contacts.length > 0
                ? contacts.map((e, index) => (
                    <span key={index}>
                      {e?.first_name || 'N/A'} {e?.last_name || 'N/A'}
                    </span>
                  ))
                : 'N/A'}
            </div>
          );
        },
      },         
      {
        accessorKey: 'contacts', // Key for the column
        header: 'Number',
        size: 2,
        Cell: ({ row }) => {
          const contacts = row?.original?.contacts; // Access the contacts array
          console.log(contacts, 'contacts -->');
      
          return (
            <div>
              {Array.isArray(contacts) && contacts.length > 0
                ? contacts.map((e, index) => (
                    <span key={index}>
                      {e?.phone_number || 'N/A'}
                    </span>
                  ))
                : 'N/A'}
            </div>
          );
        },
      },         
      {
        accessorKey: 'contacts', // Key for the column
        header: 'Email',
        size: 2,
        Cell: ({ row }) => {
          const contacts = row?.original?.contacts; // Access the contacts array
          console.log(contacts, 'contacts -->');
      
          return (
            <div>
              {Array.isArray(contacts) && contacts.length > 0
                ? contacts.map((e, index) => (
                    <span key={index}>
                      {e?.email || 'N/A'}
                    </span>
                  ))
                : 'N/A'}
            </div>
          );
        },
      },         
      {
        accessorKey: 'contacts', // Key for the column
        header: 'payment Type',
        size: 2,
        Cell: ({ row }) => {
          const contacts = row?.original?.contacts; // Access the contacts array
          console.log(contacts, 'contacts -->');
      
          return (
            <div>
              {Array.isArray(contacts) && contacts.length > 0
                ? contacts.map((e, index) => (
                    <span key={index}>
                      {e?.payment_type || 'N/A'}
                    </span>
                  ))
                : 'N/A'}
            </div>
          );
        },
      },        
      {
        accessorKey: 'address',  // The column key
        header: 'Address',       // The header for the column
        size: 10,                // Column width
        Cell: ({ row }) => {
          const address = row?.original?.address; // Get the address from the row data
          const googleMapsLink = `https://maps.google.com/?q=${encodeURIComponent(address)}`; // Construct the Google Maps link
      
          return (
            <a href={googleMapsLink} target="_blank" rel="noopener noreferrer">
              {address || 'N/A'} {/* Display the address or 'N/A' if no address */}
            </a>
          );
        },
      },      
      {
        accessorKey: 'address_details',
        header: 'Address Details',
        size: 10,
      },
      {
        accessorKey: 'address_type',
        header: 'Address Type',
        size: 10,
      },
      // {
      //   accessorKey: 'area',
      //   header: 'Area',
      //   size: 10,
      // },
      {
        accessorKey: 'collection_day',
        header: 'Collection day',
        size: 20,
      },
      {
        accessorKey: 'collection_time',
        header: 'Collection Time',
        size: 20,
      },
      {
        accessorKey: 'collection_driver_instruction',
        header: 'Collection Instruction',
        size: 20,
      },
      // {
      //   accessorKey: 'collection_delivery_type',
      //   header: 'Collection Type',
      //   size: 20,
      // },
      {
        accessorKey: 'delivery_day',
        header: 'Delivery Day',
        size: 20,
      },
      {
        accessorKey: 'delivery_time',
        header: 'Delivery Time',
        size: 20,
      },
      {
        accessorKey: 'delivery_driver_instruction',
        header: 'Delivery Instruction',
        size: 20,
      },
      {
        accessorKey: 'special_driver_instructions',
        header: 'Special  Instructions',
        size: 20,
      },
      {
        accessorKey: 'order_status',
        header: 'Status',
        size: 10,
      },
      // {
      //   accessorKey: 'service_type',
      //   header: 'Service',
      //   size: 10,
      // },
      {
        accessorKey: 'service_type', // Updated to camelCase
        header: 'Service',
        size: 2,
        Cell: ({ row }) => {
          const serviceTypes = JSON.parse(row?.original?.service_type || '[]'); // Safely parse service_type
          console.log(serviceTypes, row, 'serviceType -->');
      
          return (
            <div>
              {Array.isArray(serviceTypes) && serviceTypes.length > 0
                ? serviceTypes.join(', ') // Join services with commas
                : 'N/A'} {/* Fallback if no services are available */}
            </div>
          );
        },
      }      
    ],
    []
  );

  const navigate = useNavigate();
  const [tableData, setTableData] = useState([]);

  async function AllUsers() {
    try {
      await axiosInstance.get(`admin/detailed-orders`).then((response) => {
        console.log(response, 'data?.data');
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
    AllUsers();
  }, []);

  async function handleDelete(rowdata) {
    try {
      await axiosInstance.delete(`admin/orders/${rowdata}`).then((response) => {
        console.log(response, 'data?.orders');
        if (response?.data?.success === true) {
          enqueueSnackbar('Booking Deleted Sucessfully');
          AllUsers();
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
    <Page title="Orders">
      <Container maxWidth="lg">
        <HeaderBreadcrumbs
          heading="Orders"
          links={[{ name: '', href: '' }]}
          // action={
          //   <Button
          //     variant="contained"
          //     startIcon={<Iconify icon="eva:plus-fill" />}
          //     component={RouterLink}
          //     to={PATH_DASHBOARD.dorm.adddorm}
          //   >
          //     New Booking
          //   </Button>
          // }
        />

        <MaterialReactTable
          columns={columns}
          data={tableData}
          // enableRowActions
          // renderRowActions={({ row }) => (
          //   <Box
          //     sx={{
          //       display: 'flex',
          //       flexWrap: 'nowrap',
          //       gap: '10px',
          //       justifyContent: 'flex-center',
          //     }}
          //   >
          //     {/* <IconButton
          //       color="primary"
          //       sx={{
          //         border: '1px solid',
          //         borderColor: 'primary.main',
          //       }}
          //       onClick={() => {
          //         navigate(PATH_DASHBOARD.dorm.editdorm(row.original.id), { state: row.original });
          //       }}
          //     >
          //       <EditIcon />
          //     </IconButton> */}
          //      {/* <IconButton
          //       color="error"
          //       sx={{
          //         border: '1px solid',
          //         borderColor: 'error.main',
          //       }}
          //       onClick={() => {
          //         navigate(PATH_DASHBOARD.element.viewelement(row.original.id) , { state: row.original });
          //       }}
          //     >
          //       <RemoveRedEyeOutlined />
          //     </IconButton> */}
          //     {/* <IconButton
          //       color="error"
          //       sx={{
          //         border: '1px solid',
          //         borderColor: 'error.main',
          //       }}
          //       onClick={() => {
          //         handleDelete(row.original.id);
          //       }}
          //     >
          //       <DeleteIcon />
          //     </IconButton> */}
          //   </Box>
          // )}
          // positionActionsColumn="last"
        />
      </Container>
    </Page>
  );
}
