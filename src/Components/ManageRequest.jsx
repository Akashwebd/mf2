import {
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Typography,
  Button,
} from "@mui/material";
import { useDispatch, useSelector } from "react-redux";
import { StatusMaster } from "shell/constant";

const data = [
  { id: 1, name: "John", age: 28, city: "NYC", profession: "Developer" },
  { id: 2, name: "Jane", age: 32, city: "LA", profession: "Designer" },
  { id: 3, name: "Bob", age: 24, city: "Chicago", profession: "Analyst" },
];

export default function ManageRequest() {
  const reimbursement = useSelector((store) => store.reimbursement);
  const dispatch = useDispatch();

  const handleAction = (value, id) => (e) => {
    console.log(value, id, "check123");
    dispatch({
      type: value,
      body: {
        id: id,
      },
    });
  };
  return (
    <>
      <TableContainer sx={{ maxWidth: 700, margin: "auto", padding: "20px" }}>
        <Table sx={{ border: "1px solid black" }}>
          <TableHead>
            <TableRow>
              <TableCell>Id</TableCell>
              <TableCell>Type</TableCell>
              <TableCell>Description</TableCell>
              <TableCell>Amount</TableCell>
              <TableCell>Proof</TableCell>
              <TableCell>Status</TableCell>
              <TableCell>Action</TableCell>
              {/* <TableCell>Profession</TableCell> */}
            </TableRow>
          </TableHead>
          <TableBody>
            {reimbursement?.length > 0 ? (
              reimbursement?.map(
                ({ id, type, description, amount, status, url }) => (
                  <TableRow key={id}>
                    <TableCell>{id}</TableCell>
                    <TableCell>{type}</TableCell>
                    <TableCell>{description}</TableCell>
                    <TableCell>{amount}</TableCell>
                    <TableCell>
                      <p
                        style={{ cursor: "pointer" }}
                        onClick={() => window.open(url, "_blank")}
                      >
                        <b>View</b>
                      </p>
                    </TableCell>
                    <TableCell>{StatusMaster[status]}</TableCell>
                    <TableCell>
                      {status === "pending" ? (
                        <>
                          <Button
                            color="success"
                            onClick={handleAction("approve", id)}
                          >
                            Approve
                          </Button>
                          <Button
                            color="error"
                            onClick={handleAction("reject", id)}
                          >
                            Reject
                          </Button>
                        </>
                      ) : (
                        <p>
                          <b>Action Already Taken</b>
                        </p>
                      )}
                    </TableCell>
                  </TableRow>
                )
              )
            ) : (
              <Typography
                component="p"
                variant="p"
                sx={{
                  fontFamily: "Poppins, sans-serif",
                  color: "#0D2762",
                  textAlign: "center",
                  //   fontSize: 25,
                  //   fontWeight: 500,
                }}
              >
                No Reimbursement Requested Yet
              </Typography>
            )}
          </TableBody>
        </Table>
      </TableContainer>
    </>
  );
}
