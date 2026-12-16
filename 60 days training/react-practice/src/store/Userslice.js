import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import axios from 'axios';

const API_URL = 'http://localhost:3000/users';
const COURSE_API = 'http://localhost:3000/course';

export const registerUser = createAsyncThunk(
    'user/registerUser',
    async (user, { rejectWithValue }) => {
        try {
            const existingUser = await axios.get(
                `${API_URL}?email=${encodeURIComponent(user.email)}`
            );

            if (existingUser.data.length > 0) {
                return rejectWithValue("This user already exixt")
            }

            const response = await axios.post(`${API_URL}`, user);
            return response.data;
        } catch (error) {
            return rejectWithValue(error.response?.data?.message || "unable to add user")
        }
    }
);
export const loginUser = createAsyncThunk(
    'user/loginUser',
    async (_, { rejectWithValue }) => {
        try {
            const response = await axios.get(`${API_URL}`)
            return response.data;
        } catch (error) {
            return rejectWithValue(error.response?.data?.message || "unable to loging User")
        }
    }
);

export const addCourse = createAsyncThunk(
    'user/addCourse',
    async (course, { rejectWithValue }) => {
        try {
            const reponse = await axios.post(`${COURSE_API}`, course)
            return reponse.data
        } catch (error) {
            return rejectWithValue(error.response?.data?.message || "unable to course")
        }
    }
);

export const getCourse = createAsyncThunk(
    'user/getCourse',
    async (_, { rejectWithValue }) => {
        try {
            const response = await axios.get(`${COURSE_API}`)
            return response.data
        }
        catch (error) {
            return rejectWithValue(error.response?.data?.message || "unable to get the course")
        }
    }
);

export const deleteCourse = createAsyncThunk(
    'user/deleteCourse',
    async (id, { rejectWithValue }) => {
        try {
            const response = await axios.delete(`${COURSE_API}/${id}`);
            return response.data
        } catch (error) {
            return rejectWithValue(error.reponse?.data?.message || "unable to delete the course")
        }
    }
);

export const addCourseStudent = createAsyncThunk(
    'user/addCourseStudent',
    async ({ id, studentDetails }, { rejectWithValue }) => {
        try {
            const response = await axios.patch(`${API_URL}/${id}`, { addcoursetoStudent: studentDetails })
            return response.data
        } catch (error) {
            return rejectWithValue(error.reponse?.data?.message || "unable add course to student")
        }
    }
);

export const deleteCoursetoStudent = createAsyncThunk(
    'user/deleteCoursetoStudent',
    async ({ userId, updatedCourses }, { rejectWithValue }) => {
        try {
            const response = await axios.patch(
                `${API_URL}/${userId}`,
                {
                    addcoursetoStudent: updatedCourses
                }
            );

            return response.data;

        } catch (error) {
            return rejectWithValue(
                error.response?.data?.message || "unable to delete course"
            )
        }
    }
)


const Userslice = createSlice({
    name: "user",
    initialState: { registers: [], courseDetails: [], currentUser: null, loading: false, error: null },
    reducers: {
        setCurrentUser: (state, action) => { state.currentUser = action.payload, console.log(state.currentUser) }
    },
    extraReducers: (builder) => {
        builder

            .addCase(loginUser.pending, (state) => { state.loading = true, state.error = null })
            .addCase(loginUser.fulfilled, (state, action) => {
                state.loading = false, state.registers = action.payload
            })
            .addCase(loginUser.rejected, (state, action) => {
                state.error = action.payload || action.error.message
            })

            .addCase(registerUser.fulfilled, (state, action) => { state.registers.push(action.payload); })
            .addCase(registerUser.rejected, (state, action) => {
                state.error = action.payload || action.error.message
            })

            .addCase(addCourse.fulfilled, (state, action) => { state.courseDetails.push(action.payload) })
            .addCase(addCourse.rejected, (state, action) => {
                state.error = action.payload || action.error.message
            })

            .addCase(getCourse.pending, (state) => { state.loading = true, state.error = null })
            .addCase(getCourse.fulfilled, (state, action) => { state.loading = false, state.courseDetails = action.payload })
            .addCase(getCourse.rejected, (state, action) => {
                state.error = action.payload || action.error.message
            })

            .addCase(deleteCourse.fulfilled, (state, action) => {
                state.courseDetails = state.courseDetails.filter(
                    (course) => course.id !== action.payload.id
                );
            })
            .addCase(deleteCourse.rejected, (state, action) => { state.error = action.payload || action.error.message })

            .addCase(addCourseStudent.fulfilled, (state, action) => {
                const updateUser = action.payload;

                state.currentUser = updateUser;

                const index = state.registers.findIndex(
                    (user) => user.id === updateUser.id
                );

                if (index !== -1) {
                    state.registers[index] = updateUser
                }

            })

            .addCase(deleteCoursetoStudent.fulfilled, (state, action) => {

                const updateUser = action.payload;

                state.currentUser = updateUser;

                const index = state.registers.findIndex(
                    (user) => user.id === updateUser.id
                );

                if (index !== -1) {
                    state.registers[index] = updateUser;
                }

            })
    }
})
export default Userslice.reducer
export const { setCurrentUser } = Userslice.actions;