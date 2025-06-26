import React from 'react';
import { useForm } from "react-hook-form";
import Swal from "sweetalert2";
import { useEffect, useState } from "react";

const districts = [
  "Dhaka", "Chattogram", "Khulna", "Rajshahi", "Sylhet", "Barishal", "Rangpur", "Mymensingh",
  // Add all 64 districts here
];

const BeARider = () => {
    const { register, handleSubmit, setValue, watch, formState: { errors } } = useForm();
    const [filteredDistricts, setFilteredDistricts] = useState(districts);
    const [searchText, setSearchText] = useState("");

    const districtInput = watch("district");

    useEffect(() => {
        const filtered = districts.filter((d) =>
            d.toLowerCase().includes(searchText.toLowerCase())
        );
        setFilteredDistricts(filtered);
    }, [searchText]);

    const onSubmit = async (data) => {
        const formData = {
            ...data,
            status: "pending",
            created_at: new Date().toISOString(),
        };

        console.log("Rider Application:", formData);

        Swal.fire({
            icon: "success",
            title: "Application Submitted!",
            text: "Your application is pending approval.",
        });

        // Send formData to your server or database here
    };

    return (
        <div className="max-w-2xl mx-auto p-6 bg-base-100 rounded-xl shadow">
            <h2 className="text-2xl font-bold mb-2">Become a Rider</h2>
            <p className="text-gray-500 mb-6">Fill out the form to apply as a delivery rider.</p>

            <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
                <div className="grid grid-cols-1 gap-4">
                    {/* Name */}
                    <input
                        type="text"
                        placeholder="Full Name"
                        className="input input-bordered w-full"
                        {...register("name", { required: true })}
                    />
                    {errors.name && <span className="text-red-500 text-sm">Name is required</span>}

                    {/* Email */}
                    <input
                        type="email"
                        placeholder="Email Address"
                        className="input input-bordered w-full"
                        {...register("email", { required: true })}
                    />
                    {errors.email && <span className="text-red-500 text-sm">Email is required</span>}

                    {/* Phone */}
                    <input
                        type="tel"
                        placeholder="Phone Number"
                        className="input input-bordered w-full"
                        {...register("phone", { required: true })}
                    />
                    {errors.phone && <span className="text-red-500 text-sm">Phone number is required</span>}

                    {/* NID */}
                    <input
                        type="text"
                        placeholder="National ID Number"
                        className="input input-bordered w-full"
                        {...register("nid", { required: true })}
                    />
                    {errors.nid && <span className="text-red-500 text-sm">NID is required</span>}

                    {/* Driving License */}
                    <input
                        type="text"
                        placeholder="Driving License Number"
                        className="input input-bordered w-full"
                        {...register("driving_license", { required: true })}
                    />
                    {errors.driving_license && (
                        <span className="text-red-500 text-sm">Driving license number is required</span>
                    )}

                    {/* District search input */}
                    <input
                        type="text"
                        placeholder="Search district"
                        className="input input-bordered w-full"
                        onChange={(e) => setSearchText(e.target.value)}
                        value={searchText}
                    />

                    {/* District select */}
                    <select
                        className="select select-bordered w-full"
                        {...register("district", { required: true })}
                        onChange={(e) => {
                            setValue("district", e.target.value);
                            setSearchText(e.target.value);
                        }}
                        value={districtInput}
                    >
                        <option value="">Select District</option>
                        {filteredDistricts.map((district, idx) => (
                            <option key={idx} value={district}>
                                {district}
                            </option>
                        ))}
                    </select>
                    {errors.district && <span className="text-red-500 text-sm">District is required</span>}

                    {/* Bike Model */}
                    <input
                        type="text"
                        placeholder="Bike Model (e.g., Honda CB 150R)"
                        className="input input-bordered w-full"
                        {...register("bike_model", { required: true })}
                    />
                    {errors.bike_model && (
                        <span className="text-red-500 text-sm">Bike model is required</span>
                    )}

                    {/* Bike Reg No */}
                    <input
                        type="text"
                        placeholder="Bike Registration Number"
                        className="input input-bordered w-full"
                        {...register("bike_registration", { required: true })}
                    />
                    {errors.bike_registration && (
                        <span className="text-red-500 text-sm">Registration number is required</span>
                    )}

                    {/* Extra Info */}
                    <textarea
                        placeholder="Any additional information (optional)"
                        className="textarea textarea-bordered w-full"
                        {...register("note")}
                    ></textarea>
                </div>

                <button type="submit" className="btn btn-primary text-black w-full mt-4">
                    Submit Application
                </button>
            </form>
        </div>
    );
};

export default BeARider;