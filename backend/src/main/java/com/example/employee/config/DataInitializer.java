package com.example.employee.config;

import com.example.employee.entity.Employee;
import com.example.employee.repository.EmployeeRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.boot.CommandLineRunner;
import org.springframework.stereotype.Component;

import java.math.BigDecimal;
import java.time.LocalDate;
import java.util.Arrays;

@Component
@RequiredArgsConstructor
public class DataInitializer implements CommandLineRunner {

    private final EmployeeRepository employeeRepository;

    @Override
    public void run(String... args) {
        Employee emp1 = Employee.builder()
                .employeeNo("EMP001")
                .name("张三")
                .gender("男")
                .department("技术部")
                .position("高级工程师")
                .hireDate(LocalDate.of(2020, 3, 15))
                .email("zhangsan@example.com")
                .phone("13800138001")
                .salary(new BigDecimal("15000"))
                .status("在职")
                .build();

        Employee emp2 = Employee.builder()
                .employeeNo("EMP002")
                .name("李四")
                .gender("女")
                .department("人事部")
                .position("人事经理")
                .hireDate(LocalDate.of(2019, 5, 20))
                .email("lisi@example.com")
                .phone("13800138002")
                .salary(new BigDecimal("18000"))
                .status("在职")
                .build();

        Employee emp3 = Employee.builder()
                .employeeNo("EMP003")
                .name("王五")
                .gender("男")
                .department("财务部")
                .position("财务主管")
                .hireDate(LocalDate.of(2021, 1, 10))
                .email("wangwu@example.com")
                .phone("13800138003")
                .salary(new BigDecimal("16000"))
                .status("在职")
                .build();

        Employee emp4 = Employee.builder()
                .employeeNo("EMP004")
                .name("赵六")
                .gender("男")
                .department("技术部")
                .position("前端工程师")
                .hireDate(LocalDate.of(2022, 6, 1))
                .email("zhaoliu@example.com")
                .phone("13800138004")
                .salary(new BigDecimal("12000"))
                .status("在职")
                .build();

        Employee emp5 = Employee.builder()
                .employeeNo("EMP005")
                .name("孙七")
                .gender("女")
                .department("市场部")
                .position("市场专员")
                .hireDate(LocalDate.of(2023, 2, 28))
                .email("sunqi@example.com")
                .phone("13800138005")
                .salary(new BigDecimal("10000"))
                .status("在职")
                .build();

        employeeRepository.saveAll(Arrays.asList(emp1, emp2, emp3, emp4, emp5));
    }
}
