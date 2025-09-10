package org.craftedsw.adapters;

import org.craftedsw.domain.Clock;
import java.time.LocalDate;

public class SystemClock implements Clock {
    @Override
    public LocalDate today() {
        return LocalDate.now();
    }
}
