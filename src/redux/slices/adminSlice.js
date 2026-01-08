import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import { BASE_URL } from "../../config/settings";
import httpRequest from "../../utils/httpRequest";

const initialState = {
    administrators: [],
    loading: false,
    error: null,
    editAdministrator: null,
    administratorDetails: null,
    pagination: {
        currentPage: 1,
        pageSize: 20,
        totalPages: 0,
        totalRecords: 0,
    },
};

export const fetchAdministrators = createAsyncThunk(
    "administrator/fetchAdministrators",
    async ({ accountId, page = 1, pageSize = 20 } = {}, { rejectWithValue }) => {
        try {
            const params = new URLSearchParams();

            if (accountId) {
                params.append('AccountId', accountId);
            }
            params.append('Page', page);
            params.append('PageSize', pageSize);

            const queryString = params.toString();
            const response = await httpRequest(
                `${BASE_URL}/v2/Administrative${queryString ? `?${queryString}` : ''}`
            );

            if (response?.response?.data) {
                throw response;
            }
            return response;
        } catch (error) {
            return rejectWithValue(error?.response?.data);
        }
    }
);

const administratorSlice = createSlice({
    name: "administrator",
    initialState,
    reducers: {
        clearError: (state) => {
            state.error = null;
        },
        setPage: (state, { payload }) => {
            state.pagination.currentPage = payload;
        },
        setUpdateAdministratorPagination: (state, { payload }) => {
            state.pagination.currentPage = payload;
        },
        setUpdateAdministratorPageSize: (state, { payload }) => {
            state.pagination.pageSize = payload;
        },
        setEditAdministrator: (state, { payload }) => {
            state.editAdministrator = payload;
        },
        setAdministratorDetails: (state, { payload }) => {
            state.administratorDetails = payload;
        },
    },
    extraReducers: (builder) => {
        // Fetch Administrators
        builder.addCase(fetchAdministrators.pending, (state) => {
            state.loading = true;
        });

        builder.addCase(fetchAdministrators.fulfilled, (state, { payload }) => {
            state.loading = false;
            state.administrators = payload?.data || [];
            state.pagination = {
                currentPage: payload?.currentPage || 1,
                pageSize: payload?.pageSize || 20,
                totalPages: payload?.totalPages || 0,
                totalRecords: payload?.totalRecord || 0,
            };
            state.error = null;
        });

        builder.addCase(fetchAdministrators.rejected, (state, { payload }) => {
            state.loading = false;
            state.error = payload?.error?.description || "Failed to fetch administrators";
        });
    },
});

export default administratorSlice.reducer;
export const {
    clearError,
    setPage,
    setUpdateAdministratorPagination,
    setUpdateAdministratorPageSize,
    setEditAdministrator,
    setAdministratorDetails
} = administratorSlice.actions;