import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import { BASE_URL } from "../../config/settings";
import httpRequest from "../../utils/httpRequest";

const initialState = {
    members: [],
    loading: false,
    error: null,
    editMember: null,
    memberDetails: null,
    pagination: {
        currentPage: 1,
        pageSize: 10,
        totalPages: 0,
        totalRecords: 0,
    },
};

export const fetchMembers = createAsyncThunk(
    "member/fetchMembers",
    async ({ page = 1, pageSize = 10, searchTerm = "" } = {}, { rejectWithValue }) => {
        try {
            let url = `${BASE_URL}/v2/Administrative/members?Page=${page}&PageSize=${pageSize}`;
            if (searchTerm && String(searchTerm).trim().length > 0) {
                url += `&SearchTerm=${encodeURIComponent(searchTerm)}`;
            }

            const response = await httpRequest(url);

            if (response?.response?.data) {
                throw response;
            }

            return response;
        } catch (error) {
            return rejectWithValue(error?.response?.data);
        }
    }
);


const memberSlice = createSlice({
    name: "member",
    initialState,
    reducers: {
        clearError: (state) => {
            state.error = null;
        },
        setPage: (state, { payload }) => {
            state.pagination.currentPage = payload;
        },
        setUpdateMemberPagination: (state, { payload }) => {
            state.pagination.currentPage = payload;
        },
        setUpdateMemberPageSize: (state, { payload }) => {
            state.pagination.pageSize = payload;
        },
        setEditMember: (state, { payload }) => {
            state.editMember = payload;
        },
        setMemberDetails: (state, { payload }) => {
            state.memberDetails = payload;
        },
    },
    extraReducers: (builder) => {
        // Fetch Members
        builder.addCase(fetchMembers.pending, (state) => {
            state.loading = true;
        });

        builder.addCase(fetchMembers.fulfilled, (state, { payload }) => {
            state.loading = false;
            state.members = payload?.data || [];
            state.pagination = {
                currentPage: payload?.currentPage || 1,
                pageSize: payload?.pageSize || 10,
                totalPages: payload?.totalPages || 0,
                totalRecords: payload?.totalRecord || 0,
            };
            state.error = null;
        });

        builder.addCase(fetchMembers.rejected, (state, { payload }) => {
            state.loading = false;
            state.error = payload?.error?.description || "Failed to fetch members";
        });
    },
});

export default memberSlice.reducer;
export const {
    clearError,
    setPage,
    setUpdateMemberPagination,
    setUpdateMemberPageSize,
    setEditMember,
    setMemberDetails
} = memberSlice.actions;