const express=require('express')
const router=express.Router();
const {getClassStudentsDetails,getNameHadas,AddStudent,HasAvgIs100,DeleteName,updateAvgByName}=require('../controllers/school')

router.get('/getClassStudentsDetails',getClassStudentsDetails)
router.get('/getNameHadas',getNameHadas)
router.post('/AddStudent',AddStudent)
router.get('/HasAvgIs100',HasAvgIs100)
router.delete('/DeleteName/:fName', DeleteName)
router.put('/updateAvgByName/:fName',updateAvgByName)
module.exports=router
