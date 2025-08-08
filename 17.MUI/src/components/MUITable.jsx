import { Table, TableBody, TableCell, TableHead, TableRow } from '@mui/material'
import React from 'react'

function MUITable() {
    const rows = [
        { id: 1, firstName: 'Buse', lastName: 'Yılmaz', age: 27 },
        { id: 2, firstName: 'Kübra', lastName: 'Kapar', age: 25 },
        { id: 3, firstName: 'Enes', lastName: 'Bayram', age: 23 },
        { id: 4, firstName: 'Ezgi', lastName: 'Kılıç', age: 28 }
    ]
    return (
        <Table>
            <TableHead>
                <TableRow>
                    <TableCell>ID</TableCell>
                    <TableCell>FIRSTNAME</TableCell>
                    <TableCell>LASTNAME</TableCell>
                    <TableCell>AGE</TableCell>
                </TableRow>
            </TableHead>
            <TableBody>{rows.map((row, index) => (
                <TableRow key={row.id}>
                    <TableCell>{row.id}</TableCell>
                    <TableCell>{row.firstName}</TableCell>
                    <TableCell>{row.lastName}</TableCell>
                    <TableCell>{row.age}</TableCell>
                </TableRow>
            ))}
            </TableBody>
        </Table>
    )
}

export default MUITable